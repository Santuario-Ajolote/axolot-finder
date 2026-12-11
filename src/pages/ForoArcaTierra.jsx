import React, { useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';

const fields = [
  'Periodo reportado',
  'Desglose por familia (una línea por familia): nombre autorizado o identificador, pueblo o paraje, producto y monto pagado en MXN u otro beneficio',
  'Cuántas chinampas ha comprado la empresa desde el inicio de sus actividades',
  'Cuántas de las adquiridas siguen siendo propiedad privada de la empresa',
  'Razón social titular, parajes y fecha de corte',
  'Chinampas rentadas o trabajadas por acuerdo con las familias (por separado)',
  'Enlaces públicos de respaldo',
];
export default function ForoArcaTierra() {
  const transparency = new URLSearchParams(window.location.search).get('tema') === 'transparencia';
  const thread = transparency ? 'transparencia-arca-tierra' : 'manifiesto-arca-tierra';
  const [name, setName] = useState('');
  const [body, setBody] = useState('');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [limit, setLimit] = useState(30);
  const client = useQueryClient();
  const {data = [], isLoading, isError} = useQuery({
    queryKey: ['foro-manifiesto', thread, limit],
    queryFn: async () => {
      const result = await base44.entities.ForumPost.filter({parent_id: thread}, '-created_date', limit + 1);
      return Array.isArray(result) ? result : result.items;
    },
    refetchInterval: 30000,
  });
  async function submit(event) {
    event.preventDefault();
    if (busy || (!transparency && !body.trim())) return;
    const details = new FormData(event.currentTarget);
    const content = transparency ? [body.trim(), ...fields.map((label, i) => {
      const value = String(details.get('field'+i) || '').trim();
      return value ? label + ' · ' + value : '';
    })].filter(Boolean).join('\n\n') : body.trim();
    if (!content.trim()) { setMessage('Completa al menos un campo para enviar tu respuesta.'); return; }
    const form = event.currentTarget;
    setBusy(true);
    try {
      await base44.entities.ForumPost.create({title:transparency ? 'Respuesta al reto de transparencia' : 'Comentario al manifiesto', parent_id:thread, category:'general', author_name:name.trim() || 'Anónimo', content});
      form.reset(); setBody(''); setMessage(transparency ? 'Tu respuesta ya es pública.' : 'Tu comentario se publicó.');
      await client.invalidateQueries({queryKey:['foro-manifiesto']});
    } catch { setMessage('No se pudo publicar. Tu texto sigue aquí para que puedas reintentar.'); }
    finally { setBusy(false); }
  }
  return <main className="mx-auto max-w-3xl space-y-6 px-5 py-9">
    <a href="/noticias/voces-de-xochimilco-arca-tierra.html" className="underline">← Leer el manifiesto</a>
    <h1 className="font-heading text-4xl font-bold">{transparency ? 'Área de transparencia de Arca Tierra' : 'Foro comunitario sobre Arca Tierra'}</h1>
    <p>{transparency ? 'Formulario para responder sobre las 50 familias y la propiedad de las chinampas. Al enviarla, la respuesta queda publicada aquí para la comunidad y la redacción. Incluye nombres solo con autorización de las familias. En su lugar puedes usar números del 01 al 50. Indica el paraje sin incluir domicilios particulares.' : '¿Qué has vivido o qué opinas? Aquí tienen lugar las opiniones favorables y las críticas. Tu comentario será público.'}</p>
    <form onSubmit={submit} className="space-y-4 border-y py-5">
      <label className="block font-semibold">{transparency ? 'Nombre de quien responde y organización que representa (opcional)' : 'Nombre o seudónimo (opcional)'}<input value={name} onChange={e=>setName(e.target.value)} maxLength={80} className="mt-1 block w-full rounded border bg-background p-3" /></label>
      {transparency && fields.map((label, i) => <label className="block font-semibold" key={label}>{label}<textarea name={'field'+i} rows={i === 1 ? 10 : 2} placeholder={i === 1 ? 'Familia 01 | Pueblo o paraje | Producto | Monto pagado en MXN' : undefined} className="mt-1 block w-full rounded border bg-background p-3" /></label>)}
      <label className="block font-semibold">{transparency ? 'Observaciones adicionales (opcional)' : 'Tu comentario'}<textarea value={body} onChange={e=>setBody(e.target.value)} maxLength={5000} required={!transparency} rows={5} className="mt-1 block w-full rounded border bg-background p-3" /></label>
      <button disabled={busy || (!transparency && !body.trim())} className="rounded bg-[#932a24] px-5 py-3 font-bold text-white disabled:opacity-60">{busy?'Publicando…':transparency?'Enviar y publicar la respuesta':'Publicar mi comentario'}</button>
      <p role="status">{message}</p>
    </form>
    <h2 className="font-heading text-2xl font-bold">{transparency ? 'Respuestas al reto' : 'Comentarios de la comunidad'}</h2>
    {isLoading ? <p>Cargando comentarios…</p> : isError ? <p>No se pudieron cargar los comentarios.</p> : !data.length ? <p>{transparency ? 'Todavía no hay respuestas publicadas.' : 'Abre la conversación con tu comentario.'}</p> : data.slice(0,limit).map(post=><article key={post.id} className="border-t py-4"><strong>{post.author_name || 'Anónimo'}</strong><p className="mt-2 whitespace-pre-wrap break-words">{post.content}</p></article>)}
    {data.length>limit && <button className="underline" onClick={()=>setLimit(n=>n+30)}>Ver más comentarios</button>}
  </main>;
}