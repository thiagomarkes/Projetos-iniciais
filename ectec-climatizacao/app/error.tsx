'use client';
export default function Error({ reset }: { reset: () => void }) {
  return <main className="section center"><h1>Algo deu errado</h1><p>Não foi possível carregar esta página.</p><button className="btn btn-primary" onClick={reset}>Tentar novamente</button></main>;
}
