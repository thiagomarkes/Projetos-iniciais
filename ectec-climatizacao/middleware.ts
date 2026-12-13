import { createServerClient, type CookieOptions } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';

export async function middleware(req: NextRequest) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const isLogin = req.nextUrl.pathname === '/admin/login';
  const toLogin = () => NextResponse.redirect(new URL('/admin/login', req.url));
  if (!url || !key) return isLogin ? NextResponse.next() : toLogin();

  let res = NextResponse.next({ request: req });
  const db = createServerClient(url, key, {
    cookies: {
      getAll: () => req.cookies.getAll(),
      setAll: (list: { name: string; value: string; options: CookieOptions }[]) => {
        list.forEach(({ name, value }) => req.cookies.set(name, value));
        res = NextResponse.next({ request: req });
        list.forEach(({ name, value, options }) => res.cookies.set(name, value, options));
      },
    },
  });
  const { data: { user } } = await db.auth.getUser();
  if (isLogin) return res;
  if (!user) return toLogin();
  const { data: isAdmin } = await db.rpc('is_admin');
  return isAdmin ? res : toLogin();
}
export const config = { matcher: ['/admin/:path*'] };
