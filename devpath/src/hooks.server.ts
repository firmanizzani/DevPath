import type { Handle } from '@sveltejs/kit';
import { createServerClient } from '@supabase/ssr';
import { PUBLIC_SUPABASE_ANON_KEY, PUBLIC_SUPABASE_URL } from '$env/static/public';

/**
 * Sesi Supabase dibaca dari cookie pada setiap request (SSR) sehingga
 * `locals.user` tersedia untuk halaman server maupun komponen via PageData.
 */
export const handle: Handle = async ({ event, resolve }) => {
	event.locals.supabase = createServerClient(PUBLIC_SUPABASE_URL, PUBLIC_SUPABASE_ANON_KEY, {
		cookies: {
			getAll: () => event.cookies.getAll(),
			setAll: (cookiesToSet) => {
				cookiesToSet.forEach(({ name, value, options }) =>
					event.cookies.set(name, value, { ...options, path: '/' })
				);
			}
		}
	});

	const hasSessionCookie = event.cookies
		.getAll()
		.some((cookie) => cookie.name.startsWith('sb-') && cookie.name.includes('-auth-token'));

	if (hasSessionCookie) {
		const {
			data: { user }
		} = await event.locals.supabase.auth.getUser();
		event.locals.user = user;
	} else {
		event.locals.user = null;
	}

	return resolve(event);
};
