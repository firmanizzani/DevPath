import type { BabModule, Scope } from '$lib/data/types';
import { scopes as localScopes, BABS_PER_SCOPE } from '$lib/data/meta';

const RAW_BASE = import.meta.env.PUBLIC_API_URL ?? '';
const BASE = RAW_BASE.replace(/\/$/, '');
const TIMEOUT_MS = 900;
const API_COOLDOWN_MS = 60_000;

/** Setelah API gagal/timeout, berhenti mencoba sementara agar navigasi tetap instan dengan data lokal. */
let apiDisabledUntil = 0;

function apiAvailable(): boolean {
	return BASE.length > 0 && Date.now() >= apiDisabledUntil;
}

function markApiFailure() {
	apiDisabledUntil = Date.now() + API_COOLDOWN_MS;
}

const localModuleLoaders: Record<string, () => Promise<{ modules: BabModule[] }>> = {
	'software-engineer': () => import('../data/modules/software-engineer'),
	'ui-ux-designer': () => import('../data/modules/ui-ux-designer'),
	'frontend-developer': () => import('../data/modules/frontend-developer'),
	'backend-developer': () => import('../data/modules/backend-developer'),
	'data-analyst': () => import('../data/modules/data-analyst'),
	'cloud-engineer': () => import('../data/modules/cloud-engineer'),
	'network-engineer': () => import('../data/modules/network-engineer')
};

async function localScopeModules(scopeId: string): Promise<BabModule[]> {
	const loader = localModuleLoaders[scopeId];
	if (!loader) return [];
	try {
		const mod = await loader();
		return mod.modules;
	} catch {
		return [];
	}
}

export type DataSource = 'api' | 'local';

async function apiGet<T>(path: string): Promise<T | null> {
	if (!apiAvailable()) return null;
	try {
		const res = await fetch(`${BASE}${path}`, {
			signal: AbortSignal.timeout(TIMEOUT_MS),
			headers: { accept: 'application/json' }
		});
		if (!res.ok) {
			if (res.status >= 500) markApiFailure();
			return null;
		}
		return (await res.json()) as T;
	} catch {
		markApiFailure();
		return null;
	}
}

export async function fetchScopes(): Promise<{ data: Scope[]; source: DataSource }> {
	const remote = await apiGet<Scope[]>('/api/scopes');
	if (Array.isArray(remote) && remote.length > 0) return { data: remote, source: 'api' };
	return { data: localScopes, source: 'local' };
}

export async function fetchModule(
	scopeId: string,
	babNumber: number
): Promise<{ data: BabModule | undefined; source: DataSource }> {
	const remote = await apiGet<BabModule>(`/api/scopes/${scopeId}/modules/${babNumber}`);
	if (remote && remote.id) return { data: remote, source: 'api' };
	const local = (await localScopeModules(scopeId)).find((m) => m.bab_number === babNumber);
	return { data: local, source: 'local' };
}

export async function fetchScopeModules(
	scopeId: string
): Promise<{ data: BabModule[]; source: DataSource }> {
	const remote = await apiGet<BabModule[]>(`/api/scopes/${scopeId}/modules`);
	if (Array.isArray(remote) && remote.length > 0) return { data: remote, source: 'api' };
	const local = (await localScopeModules(scopeId))
		.filter((m) => m.scope_id === scopeId)
		.sort((a, b) => a.bab_number - b.bab_number);
	return { data: local, source: 'local' };
}

export async function fetchNextModuleSummary(
	scopeId: string,
	babNumber: number
): Promise<{ bab_number: number; title: string; subtitle: string; quizCount: number } | null> {
	if (babNumber >= BABS_PER_SCOPE) return null;
	const { data } = await fetchModule(scopeId, babNumber + 1);
	if (!data) return null;
	return {
		bab_number: data.bab_number,
		title: data.title,
		subtitle: data.subtitle,
		quizCount: data.quiz.length
	};
}

export const apiStatus = {
	base: BASE,
	enabled: BASE.length > 0
};

export interface QuizSubmitResult {
	score: number;
	correct: number;
	total: number;
	passed: boolean;
	saved: boolean;
}

/**
 * Kirim seluruh jawaban kuis untuk dinilai server (`POST /api/modules/:babId/submit`).
 * Server menyimpan ke `user_progress` bila skor >= 70 dan token disertakan.
 * Mengembalikan null bila API mati/tidak merespons — pemanggil memakai penilaian lokal.
 */
export async function postQuizSubmit(
	babId: number,
	answers: number[]
): Promise<QuizSubmitResult | null> {
	if (!apiAvailable()) return null;
	try {
		const { accessToken } = await import('./supabase');
		const token = await accessToken();
		const res = await fetch(`${BASE}/api/modules/${babId}/submit`, {
			method: 'POST',
			headers: {
				'content-type': 'application/json',
				accept: 'application/json',
				...(token ? { authorization: `Bearer ${token}` } : {})
			},
			body: JSON.stringify({ answers }),
			signal: AbortSignal.timeout(TIMEOUT_MS)
		});
		if (!res.ok) {
			if (res.status >= 500) markApiFailure();
			return null;
		}
		const data = (await res.json()) as Partial<QuizSubmitResult>;
		if (typeof data?.score !== 'number' || typeof data?.correct !== 'number') return null;
		return {
			score: data.score,
			correct: data.correct,
			total: typeof data.total === 'number' ? data.total : answers.length,
			passed: data.passed === undefined ? data.score >= 70 : Boolean(data.passed),
			saved: Boolean(data.saved)
		};
	} catch {
		markApiFailure();
		return null;
	}
}
