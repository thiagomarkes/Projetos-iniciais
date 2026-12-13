'use client';
import { useState, type FormEvent } from 'react';
import { supabase, supabaseReady } from '@/lib/supabase-browser';

export default function Login() {
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!supabaseReady) return setError('Configure o Supabase (veja o LEIA-ME) para acessar o painel.');
    const form = new FormData(e.currentTarget);
    setBusy(true);
    const db = supabase();
    const { error } = await db.auth.signInWithPassword({ email: String(form.get('email')), password: String(form.get('password')) });
    if (!error && (await db.rpc('is_admin')).data) return location.assign('/admin');
    if (!error) await db.auth.signOut();
    setError('E-mail ou senha inválidos, ou usuário sem permissão.');
    setBusy(false);
  }
  return (
    <main className="login">
      <form className="card" onSubmit={submit}>
        <h1>Painel</h1>
        <label>E-mail<input name="email" type="email" required autoComplete="username" /></label>
        <label>Senha<input name="password" type="password" required autoComplete="current-password" /></label>
        {error && <p className="errors" role="alert">{error}</p>}
        <button className="btn btn-primary" disabled={busy}>{busy ? 'Entrando…' : 'Entrar'}</button>
      </form>
    </main>
  );
}
