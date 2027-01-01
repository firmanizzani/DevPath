import { error } from '@sveltejs/kit';
import type { PageLoad } from './$types';
import { getScope, BABS_PER_SCOPE } from '$lib/data/meta';
import { fetchModule, fetchNextModuleSummary } from '$lib/services/content';

export const load: PageLoad = async ({ params }) => {
	const scope = getScope(params.scope);
	if (!scope) error(404, 'Alur karir tidak ditemukan');

	const babNumber = Number(params.bab);
	if (!Number.isInteger(babNumber) || babNumber < 1 || babNumber > BABS_PER_SCOPE) {
		error(404, 'Bab tidak ditemukan');
	}

	const [result, nextBab] = await Promise.all([
		fetchModule(scope.id, babNumber),
		fetchNextModuleSummary(scope.id, babNumber)
	]);
	const mod = result.data;
	if (!mod) error(404, 'Kuis tidak ditemukan');

	return { scope, mod, nextBab, source: result.source };
};
