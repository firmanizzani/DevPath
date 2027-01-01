import type { Scope } from './types';
import { scopes, categories } from './scopes';

export const BABS_PER_SCOPE = 7;
export const QUESTIONS_PER_BAB = 10;
export const QUESTIONS_PER_SCOPE = BABS_PER_SCOPE * QUESTIONS_PER_BAB;
export const TOTAL_SCOPES = scopes.length;
export const TOTAL_MODULES = TOTAL_SCOPES * BABS_PER_SCOPE;
export const TOTAL_QUESTIONS = TOTAL_MODULES * QUESTIONS_PER_BAB;

export function getScope(id: string | undefined): Scope | undefined {
	if (!id) return undefined;
	return scopes.find((s) => s.id === id);
}

export { scopes, categories };
export type { Scope };
