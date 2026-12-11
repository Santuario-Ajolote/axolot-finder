import React, {useState} from 'react';
import SeoHead from '@/components/SEO/SeoHead';

const zonas = [
 "Ampliación San Marcos",
 "Apatlaco",
 "Atenco",
 "Ayectl",
 "Barrio 18",
 "Caltongo",
 "Canal de Chalco",
 "Canal Nacional",
 "Cuemanco",
 "El Ranchito",
 "Fernando Celada",
 "La Asunción",
 "La Concepción Tlacoapa",
 "La Santísima",
 "Parque Ecológico de Xochimilco",
 "Puente de Urrutia",
 "San Cristóbal",
 "San Gregorio Atlapulco",
 "San Juan",
 "San Lorenzo",
 "San Luis Tlaxialtemalco (San Luis de las Flores)",
 "Santa Cruz Acalpixca",
 "Santa María Nativitas",
 "Santiago Tulyehualco",
 "Xaltocan",
 "Zona de Acuexcomatl",
 "Otra zona del humedal"
];

const symptoms = [
 ['diarrea','Diarrea'], ['vomito','Vómito'], ['dolor','Dolor de estómago'],
 ['fiebre','Fiebre'], ['piel','Irritación o ronchas en la piel'], ['ojos','Ojos rojos o irritados'],
 ['cabeza','Dolor de cabeza'], ['respirar','Dificultad para respirar']
];
function Inicio({id}) {
 return <label className="block">¿Hace cuánto comenzó por primera vez? (opcional)
 <input name={'inicio_'+id} maxLength={100} placeholder="Por ejemplo, hace dos semanas o desde 2018" className="mt-1 block w-full rounded border p-3 text-black"/></label>
}
function Question({id,label,optional=false,onAnswer}) {
 return <fieldset className="min-w-0 rounded-xl border border-slate-200 bg-white p-3 sm:p-4">
 <legend className="px-1 font-semibold leading-snug">{label}</legend>
 <div className="grid grid-cols-2 gap-3">{[['1','Sí'],['0','No']].map(([v,l])=>
 <label key={v} className="relative cursor-pointer">
 <input className="peer sr-only" type="radio" name={id} value={v} required={!optional} onChange={()=>onAnswer?.(v==="1")}/>
 <span className={["flex min-h-14 items-center justify-center gap-2 rounded-xl border px-3 text-lg font-bold text-white peer-checked:before:content-['✓'] peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2", v === "1" ? "border-green-800 bg-green-700 peer-checked:bg-green-900 peer-focus-visible:outline-green-800" : "border-blue-800 bg-blue-700 peer-checked:bg-blue-900 peer-focus-visible:outline-blue-800"].join(" ")}>{l}</span>
 </label>)}</div></fieldset>
}
export default function SaludHumedal(){
 const [status,set]=useState(''), [annex,show]=useState(false);
 const [present,change]=useState({}), [community,setCommunity]=useState(null), [other,setOther]=useState(null);
 const [zona, setZona] = useState("");
 async function submit(e){
 e.preventDefault(); if(status==='sending') return;
 const d=new FormData(e.currentTarget), data={zona:d.get('zona'),correo:d.get('correo').trim(),consentimiento:true,periodo_encuesta:'abierto'};
 for(const k of ['edad','nombre','zona_otra','testimonio','otra_descripcion','inicio_otra',...symptoms.map(([id])=>'inicio_'+id)]){const v=d.get(k)?.trim();if(v)data[k]=v;}
 for(const k of ['enfermedad_reciente','contacto','consulta','cancer','comunidad','otra','otra_recurrente',...symptoms.flatMap(([id])=>[id,'tuvo_'+id])]) if(d.has(k))data[k]=d.get(k)==='1';
 for(const [id] of symptoms) if(data['tuvo_'+id]===false)data[id]=false;
 if(data.comunidad)data.sintomas_comunidad=d.getAll('sintomas_comunidad');
 set('sending');
 try {const r=await fetch('/api/apps/6a0001949163ade945a0c48b/entities/EncuestaSaludHumedal',{method:'POST',credentials:'omit',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});if(!r.ok)throw Error(); const saved=await r.json();if(!saved.id)throw Error();set('done');}catch{set('error');}
 }
 return <main className="mx-auto w-full max-w-2xl space-y-6 bg-white px-4 py-6 text-slate-900 sm:px-6 sm:py-10"><SeoHead title="Salud de quienes viven en el humedal" canonical="https://axolotfinder.org/salud-del-humedal" description="Encuesta comunitaria de salud del humedal de Xochimilco y sus alrededores."/ >
 <header><p className="font-semibold text-teal-700">CIMA A.C. · Santuario Ajolote A.C.</p><h1 className="my-3 text-4xl font-bold">La salud de quienes viven en el humedal</h1>
 <p>¿Cómo está el agua cerca de tu casa? Quienes viven junto a los canales de Xochimilco conocen sus cambios de color, sus olores y los días en que algo se siente distinto. Cuando preocupa la contaminación del agua, importa saber cuántas personas tienen contacto con ella y qué molestias se repiten. También cuenta tu respuesta si te has sentido bien.</p>
 <p className="mt-3">Con las respuestas haremos un mapa por zona de residencia para conocer qué molestias reporta la comunidad y orientar solicitudes de atención y análisis del agua. Para conocer la causa de una enfermedad hacen falta estudios de salud y del agua.</p></header>
 {status==='done'?<p role="status" className="rounded-xl bg-teal-50 p-5 text-teal-900">Gracias por participar. Tu respuesta quedó registrada.</p>:<form onSubmit={submit} className="space-y-5"><h2 className="text-2xl font-bold">Encuesta comunitaria</h2><p>Responde una vez por persona. El correo electrónico es obligatorio y el nombre es opcional. El equipo revisará las respuestas y comunicará resultados agrupados.</p>
 <label className="block">Zona donde vives<select required name="zona" value={zona} onChange={e=>setZona(e.target.value)} className="mt-1 block w-full rounded border p-3 text-black"><option value="" disabled>Selecciona tu zona</option>{zonas.map(v=><option key={v}>{v}</option>)}</select></label>
 {zona==='Otra zona del humedal'&&<label className="block">¿Cómo se llama tu pueblo, barrio, paraje o canal?<input name="zona_otra" required pattern=".*\S.*" maxLength={120} className="mt-1 block w-full rounded border p-3 text-black"/></label>}
 <label className="block">Edad (opcional)<select name="edad" className="mt-1 block w-full rounded border p-3 text-black"><option value="">Prefiero omitirla</option>{['Menos de 18','18 a 39','40 a 59','60 o más'].map(v=><option key={v}>{v}</option>)}</select></label>
 <label className="block">Nombre (opcional)<input name="nombre" autoComplete="off" maxLength={80} className="mt-1 block w-full rounded border p-3 text-black"/></label>
 <label className="block font-semibold">Correo electrónico (obligatorio)<input required type="email" name="correo" autoComplete="email" inputMode="email" maxLength={254} className="mt-1 block w-full rounded border p-3 text-black"/></label>
 <Question id="enfermedad_reciente" label="¿Has tenido alguna enfermedad recientemente?"/>
 <Question id="contacto" label="¿Alguna vez tu piel ha estado en contacto con agua de un canal, apantle o inundación en tu zona?"/>
 <h2 className="text-2xl font-bold">¿Qué síntomas has tenido?</h2>
 <p>Piensa en todo el tiempo que has vivido en tu zona. Puedes incluir síntomas de hace días, meses o años, aunque ya hayan pasado. Si una molestia empezó y sigue presente, cuenta como un solo episodio.</p>
 {symptoms.map(([id,label])=><div key={id}>
 <Question id={'tuvo_'+id} label={label+' · ¿Te pasó?'} onAnswer={value=>change(old=>({...old,[id]:value}))}/>
 {present[id]&&<div className="ml-4 border-l-2 border-teal-600 pl-4"><Inicio id={id}/><Question id={id} label={'¿Volviste a tener este síntoma después de recuperarte?'}/></div>}</div>)}
 <Question id="consulta" label="¿Has recibido atención médica por alguno de estos síntomas?"/>
 <h2 className="text-2xl font-bold">Lo que conoces en tu comunidad</h2>
 <Question id="comunidad" label="¿Alguien más de tu zona te contó que tuvo la misma molestia dos o más veces, con una recuperación entre episodios?" onAnswer={setCommunity} optional/>
 <p className="text-sm">Si no lo sabes, puedes dejar esta pregunta en blanco.</p>
 {community&&<fieldset><legend>¿Qué molestias se le repitieron? Marca las que recuerdes, sin identificar a la persona.</legend>{[...symptoms,['otra','Otra molestia']].map(([id,label])=><label key={id} className="block py-2"><input type="checkbox" name="sintomas_comunidad" value={id}/> {label}</label>)}</fieldset>}
 <h2 className="text-2xl font-bold">Otras enfermedades</h2>
 <Question optional id="otra" label="¿Alguna vez un profesional de salud te diagnosticó alguna otra enfermedad que quieras mencionar?" onAnswer={setOther}/>
 {other&&<><label className="block">¿Qué enfermedad fue? (opcional)<input name="otra_descripcion" maxLength={100} placeholder="Sólo el nombre de la enfermedad" className="mt-1 block w-full rounded border p-3 text-black"/></label>
 <Inicio id="otra"/>
 <Question optional id="otra_recurrente" label="¿Volviste a padecer esa enfermedad después de recuperarte?"/></>}
 <button className="min-h-12 w-full rounded-xl border border-teal-700 bg-teal-50 px-4 py-3 font-semibold text-teal-900" type="button" aria-expanded={annex} onClick={()=>show(!annex)}>{annex?'Omitir anexo':'Abrir anexo opcional sobre cáncer'}</button>
 {annex&&<Question id="cancer" optional label="¿Alguna vez un médico te diagnosticó cáncer?"/>}
 <section className="space-y-3 rounded-xl bg-teal-50 p-5 text-teal-950">
 <h2 className="text-2xl font-bold">¿Te gustaría decirnos algo más?</h2>
 <label className="block">Cuéntanos con tus palabras qué ha pasado en tu comunidad (opcional).
 <textarea name="testimonio" rows={5} maxLength={2500} className="mt-2 block w-full rounded border p-3 text-black" /></label>
 <p>Tu relato lo leerá el equipo de la encuesta en privado. Si prefieres conversar personalmente, <a className="font-semibold underline" href="https://wa.me/5215555031691" target="_blank" rel="noreferrer">escríbenos por WhatsApp</a>.</p>
 </section>
 <label className="flex items-start gap-2 break-words [overflow-wrap:anywhere]"><input required type="checkbox" className="mt-1"/>Acepto que CIMA A.C. y Santuario Ajolote A.C. guarden mis respuestas de salud y mi correo para esta encuesta y envíen una copia completa al equipo del Santuario en santuario.ajolotario.mkt@gmail.com.</label>
 <button disabled={status==='sending'} className="min-h-14 w-full rounded-xl bg-teal-800 px-6 py-4 text-lg font-bold text-white hover:bg-teal-900 disabled:opacity-60">{status==='sending'?'Enviando…':'Enviar mis respuestas'}</button>
 {status==='error'&&<p role="alert">No pudimos confirmar el envío. Tus respuestas siguen aquí. Intenta de nuevo.</p>}</form>}</main>
}
