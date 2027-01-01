import { eq, asc, and } from 'drizzle-orm';
import type { BabModule, Scope } from '$lib/data/types';
import {
	scopes as localScopes,
	modules as localModules,
	modulesOfScope as localModulesOfScope,
	getModule as localGetModule
} from '$lib/data/index';
import { db, dbEnabled, schema } from './db';
import type { BabRow, QuestionRow, ScopeRow } from './db/schema';

/** Semua akses DB dibungkus try/catch: bila Supabase tak terjangkau, fallback ke konten lokal. */
async function safe<T>(fn: () => Promise<T>): Promise<T | null> {
	if (!db || !dbEnabled) return null;
	try {
		return await fn();
	} catch (error) {
		console.warn('[devpath-api] database tidak tersedia:', error instanceof Error ? error.message : error);
		return null;
	}
}

/** Cache konten di memori (konten jarang berubah) agar request berulang tidak selalu ke DB. */
const CONTENT_TTL_MS = 5 * 60 * 1000;
const contentCache = new Map<string, { expires: number; value: unknown }>();

function toScope(row: ScopeRow): Scope {
	return {
		id: row.id,
		title: row.title,
		category: row.category as Scope['category'],
		description: row.description,
		icon: row.icon_name,
		est_time: row.est_time,
		popularity: row.popularity,
		difficulty: row.difficulty
	};
}

function toQuestion(row: QuestionRow) {
	return {
		id: row.question_key,
		question: row.question,
		image_url: row.image_url,
		code: row.code,
		code_lang: (row.code_lang as BabModule['code_lang']) ?? undefined,
		code_caption: row.code_caption,
		options: (row.options as string[]) ?? [],
		correct_answer_index: row.correct_answer_index,
		explanation: row.explanation
	};
}

function toModule(bab: BabRow, questions: QuestionRow[]): BabModule {
	return {
		id: bab.id,
		scope_id: bab.scope_id,
		bab_number: bab.bab_number,
		title: bab.title,
		subtitle: bab.subtitle ?? '',
		explanation: bab.explanation,
		sections: (bab.sections as BabModule['sections']) ?? undefined,
		code_snippet: bab.code_snippet,
		code_lang: (bab.code_lang as BabModule['code_lang']) ?? undefined,
		code_caption: bab.code_caption,
		image_url: bab.image_url,
		diagram: (bab.diagram as BabModule['diagram']) ?? null,
		diagram_caption: bab.diagram_caption,
		key_points: (bab.key_points as string[]) ?? [],
		quiz: [...questions]
			.sort((a, b) => a.position - b.position)
			.map((question) => toQuestion(question))
	};
}

export async function listScopes(): Promise<Scope[]> {
	const cached = contentCache.get('scopes');
	if (cached && cached.expires > Date.now()) return cached.value as Scope[];
	const rows = await safe(() => db!.query.scopes.findMany({ orderBy: asc(schema.scopes.title) }));
	const value = rows && rows.length ? rows.map(toScope) : localScopes;
	contentCache.set('scopes', { expires: Date.now() + CONTENT_TTL_MS, value });
	return value;
}

export async function findScope(id: string): Promise<Scope | undefined> {
	const key = `scope:${id}`;
	const cached = contentCache.get(key);
	if (cached && cached.expires > Date.now()) return cached.value as Scope;
	const rows = await safe(() => db!.query.scopes.findMany({ where: eq(schema.scopes.id, id) }));
	const value = rows && rows.length ? toScope(rows[0]) : localScopes.find((scope) => scope.id === id);
	if (value) contentCache.set(key, { expires: Date.now() + CONTENT_TTL_MS, value });
	return value;
}

export async function listModules(scopeId: string): Promise<BabModule[]> {
	const key = `modules:${scopeId}`;
	const cached = contentCache.get(key);
	if (cached && cached.expires > Date.now()) return cached.value as BabModule[];
	const rows = await safe(() =>
		db!.query.babModules.findMany({
			where: eq(schema.babModules.scope_id, scopeId),
			orderBy: asc(schema.babModules.bab_number),
			with: { questions: true }
		})
	);
	const value =
		rows && rows.length
			? rows.map((bab) => toModule(bab, bab.questions ?? []))
			: localModulesOfScope(scopeId);
	contentCache.set(key, { expires: Date.now() + CONTENT_TTL_MS, value });
	return value;
}

export async function findModule(scopeId: string, babNumber: number): Promise<BabModule | undefined> {
	const key = `module:${scopeId}:${babNumber}`;
	const cached = contentCache.get(key);
	if (cached && cached.expires > Date.now()) return cached.value as BabModule;
	const rows = await safe(() =>
		db!.query.babModules.findMany({
			where: (table, { and, eq }) =>
				and(eq(table.scope_id, scopeId), eq(table.bab_number, babNumber)),
			with: { questions: true },
			limit: 1
		})
	);
	const value =
		rows && rows.length
			? toModule(rows[0], rows[0].questions ?? [])
			: localGetModule(scopeId, babNumber);
	if (value) contentCache.set(key, { expires: Date.now() + CONTENT_TTL_MS, value });
	return value;
}

export const source = () => (dbEnabled ? 'supabase(drizzle)' : 'local');

/** Cari modul berdasarkan primair key `bab_modules.id` (untuk endpoint /api/modules/:babId). */
export async function findModuleById(babId: number): Promise<BabModule | undefined> {
	const key = `module-id:${babId}`;
	const cached = contentCache.get(key);
	if (cached && cached.expires > Date.now()) return cached.value as BabModule;
	const rows = await safe(() =>
		db!.query.babModules.findMany({
			where: eq(schema.babModules.id, babId),
			with: { questions: true },
			limit: 1
		})
	);
	const value =
		rows && rows.length
			? toModule(rows[0], rows[0].questions ?? [])
			: localModules.find((mod) => mod.id === babId);
	if (value) contentCache.set(key, { expires: Date.now() + CONTENT_TTL_MS, value });
	return value;
}

export type ModuleStatus = 'not-started' | 'in-progress' | 'completed';

/**
 * Ambil skor progres pengguna untuk satu scope -> Map<bab_number, {status, score}>.
 * Tanpa user/DB mengembalikan Map kosong (semua not-started).
 */
export async function fetchScopeScores(
	userId: string | null,
	scopeId: string
): Promise<Map<number, { status: ModuleStatus; score: number }>> {
	const map = new Map<number, { status: ModuleStatus; score: number }>();
	if (!userId) return map;
	const rows = await safe(() =>
		db!
			.select()
			.from(schema.userProgress)
			.where(
				and(eq(schema.userProgress.user_id, userId), eq(schema.userProgress.scope_id, scopeId))
			)
	);
	for (const row of rows ?? []) {
		map.set(row.bab_number, {
			status: row.is_completed ? 'completed' : row.score > 0 ? 'in-progress' : 'not-started',
			score: row.score
		});
	}
	return map;
}
