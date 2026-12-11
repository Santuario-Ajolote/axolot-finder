import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Award, Leaf, Handshake, Heart, ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';
import SeoHead from '@/components/SEO/SeoHead';
import { getPageSeo } from '@/lib/seoConfig';
import { useLang } from '@/lib/LanguageContext';

const EMBLEMA_URL = 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/cc03e1808_lopngbalnco.png';
const GUARDIAN_FIGURE_URL = 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/127c502c8_Hombreverdenegativo.png';
const CERTIFICADO_URL = 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/139d4c9ef_MarisaLarayArturoGuerreroSiamesesCompany.jpg';
const CIMA_LOGO_URL = 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/5fbbe1b2a_1000025302.png';

const BENEFICIOS = [
  {
    icon: Leaf,
    title: 'Conservación del Ajolote y del Ecosistema de Xochimilco',
    text: 'El ajolote, símbolo de la biodiversidad mexicana, se encuentra en peligro de extinción. Contribuir a su conservación es esencial para preservar la rica diversidad biológica del humedal de Xochimilco, un ecosistema único que desempeña un papel crucial en la regulación del agua y en la mitigación del cambio climático.',
  },
  {
    icon: ShieldCheck,
    title: 'Reconocimiento como Empresa Comprometida con el Medio Ambiente',
    text: 'Obtener el certificado "Guardián del Ajolote" se traduce en un reconocimiento público de la responsabilidad ambiental de su empresa. Esto fortalecerá su imagen generando confianza entre los clientes, empleados y la comunidad, y posicionándola como una entidad consciente de su impacto en el entorno.',
  },
  {
    icon: Handshake,
    title: 'Oportunidad de Colaboración y Convenios',
    text: 'El certificado se puede obtener no solo a través del trabajo personal, sino también mediante donativos y convenios. Establecer acuerdos de colaboración con CIMA A.C. puede abrir puertas a asociaciones estratégicas que beneficien tanto a la conservación ambiental como a la visibilidad y reputación de su empresa.',
  },
  {
    icon: Heart,
    title: 'Impacto Positivo en la Comunidad',
    text: 'Al contribuir a la conservación del ajolote y el humedal de Xochimilco, su empresa se convierte en un agente de cambio positivo en la comunidad. Este impacto va más allá de las fronteras empresariales, generando un sentido de pertenencia y orgullo entre sus colaboradores y la sociedad en general.',
  },
];

const FORMAS = [
  { icon: Heart, label: 'Donativos', desc: 'Aporta económicamente a los programas de rescate, biofiltros y monitoreo.' },
  { icon: Handshake, label: 'Convenios', desc: 'Establece acuerdos de colaboración estratégica con CIMA A.C.' },
  { icon: Leaf, label: 'Trabajo de conservación', desc: 'Participa en brigadas, restauración de chinampas y acciones directas.' },
];

export default function GuardianAjolote() {
  const { lang } = useLang();
  const lng = lang === 'en' ? 'en' : 'es';
  const seo = getPageSeo('voluntariado', lng);

  return (
    <div className="min-h-screen bg-[#fdfbf3]">
      <SeoHead
        {...seo}
        title="Guardián del Ajolote — Certificado de Reconocimiento | Santuario Ajolote · CIMA A.C."
        description="El Certificado Guardián del Ajolote es un reconocimiento que CIMA A.C. otorga a personas físicas y morales comprometidas con la conservación del ajolote mexicano (Ambystoma mexicanum) y el humedal de Xochimilco."
        keywords="Guardián del Ajolote, certificado de conservación, CIMA A.C., responsabilidad social empresarial, conservación ajolote, Xochimilco, Ambystoma mexicanum"
        canonical="https://santuarioajolote.com/guardian-del-ajolote"
      />

      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-b from-emerald-950 via-emerald-900 to-emerald-950">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 20% 30%, #4a8d54 0%, transparent 50%), radial-gradient(circle at 80% 70%, #1B8543 0%, transparent 50%)' }} />
        <div className="relative z-10 max-w-4xl mx-auto px-4 py-14 sm:py-20 flex flex-col items-center text-center">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-400/20 text-amber-300 text-xs font-bold uppercase tracking-widest mb-5 border border-amber-400/30"
          >
            <Award className="w-3.5 h-3.5" />
            Reconocimiento Oficial · CIMA A.C.
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-heading text-4xl sm:text-6xl font-black text-white leading-[1.05] tracking-tight"
          >
            Guardián del Ajolote
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-4 text-base sm:text-lg text-emerald-50/85 max-w-2xl leading-relaxed"
          >
            Reconocimiento que otorga CIMA A.C. a personas físicas y morales comprometidas con la conservación del ajolote mexicano y el humedal de Xochimilco.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-8"
          >
            <img src={EMBLEMA_URL} alt="Emblema Guardián del Ajolote" className="w-44 h-44 sm:w-56 sm:h-56 mx-auto drop-shadow-2xl" />
          </motion.div>
        </div>
      </section>

      {/* INTRO */}
      <section className="px-4 sm:px-6 py-12 sm:py-16">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto text-center"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-100 text-emerald-700 text-xs font-bold uppercase tracking-widest mb-5">
            <Sparkles className="w-3.5 h-3.5" />
            Contribuyendo a la Conservación
          </div>
          <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
            La obtención del certificado <strong>"Guardián del Ajolote"</strong> emitido por la Asociación Civil CIMA se traduce en un reconocimiento tangible de su compromiso con la conservación del ajolote (<em>Ambystoma mexicanum</em>) en peligro de extinción. También representa una valiosa oportunidad para destacar el compromiso ambiental de su empresa y reforzar su responsabilidad social.
          </p>
        </motion.div>
      </section>

      {/* BENEFICIOS */}
      <section className="px-4 sm:px-6 pb-12 sm:pb-16">
        <div className="max-w-5xl mx-auto grid sm:grid-cols-2 gap-5 sm:gap-6">
          {BENEFICIOS.map((b, i) => {
            const Icon = b.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative rounded-3xl bg-white border border-emerald-100 p-6 sm:p-7 shadow-sm hover:shadow-lg hover:border-emerald-300 transition-all"
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-emerald-600 flex items-center justify-center text-white">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-heading text-lg font-bold text-slate-900 leading-tight mb-2">
                      {b.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{b.text}</p>
                  </div>
                </div>
                <span className="absolute top-5 right-5 text-5xl font-black text-emerald-50 select-none">
                  {i + 1}
                </span>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* CERTIFICADO SAMPLE */}
      <section className="px-4 sm:px-6 pb-12 sm:pb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto"
        >
          <div className="text-center mb-6">
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-slate-900">
              El Certificado
            </h2>
            <p className="text-sm text-slate-600 mt-2">
              Documento oficial de reconocimiento emitido por CIMA A.C.
            </p>
          </div>
          <div className="rounded-2xl overflow-hidden shadow-2xl border-4 border-emerald-700/20">
            <img
              src={CERTIFICADO_URL}
              alt="Certificado Guardián del Ajolote — ejemplo"
              className="w-full h-auto"
            />
          </div>
        </motion.div>
      </section>

      {/* FORMAS DE OBTENERLO */}
      <section className="bg-emerald-900 px-4 sm:px-6 py-12 sm:py-16">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white mb-3">
            ¿Cómo obtenerlo?
          </h2>
          <p className="text-emerald-100/80 text-sm sm:text-base mb-8 max-w-2xl mx-auto">
            El certificado se obtiene mediante contribuciones tangibles a la conservación. Hay tres caminos:
          </p>
          <div className="grid sm:grid-cols-3 gap-5">
            {FORMAS.map((f, i) => {
              const Icon = f.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="rounded-2xl bg-white/10 backdrop-blur-sm border border-emerald-400/20 p-5"
                >
                  <div className="w-11 h-11 rounded-xl bg-emerald-400/20 flex items-center justify-center text-emerald-300 mx-auto mb-3">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-white text-sm mb-1">{f.label}</h3>
                  <p className="text-xs text-emerald-100/70 leading-relaxed">{f.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 sm:px-6 py-14 sm:py-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto rounded-3xl bg-gradient-to-br from-emerald-700 via-emerald-800 to-teal-900 p-8 sm:p-12 text-center shadow-2xl"
        >
          <div className="flex justify-center gap-4 items-center mb-6">
            <img src={GUARDIAN_FIGURE_URL} alt="Guardián" className="w-16 h-16 sm:w-20 sm:h-20" />
            <img src={CIMA_LOGO_URL} alt="CIMA A.C." className="h-14 sm:h-16" />
          </div>
          <h2 className="font-heading text-2xl sm:text-4xl font-black text-white leading-tight mb-3">
            Únete a la causa. Conviértete en Guardián del Ajolote.
          </h2>
          <p className="text-emerald-50/85 text-sm sm:text-base max-w-xl mx-auto mb-7 leading-relaxed">
            Al unirse a esta causa, su empresa no solo se posiciona como una líder en responsabilidad social empresarial, sino que también contribuye directamente a la conservación de un tesoro natural invaluable.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="https://wa.me/5215555031691?text=Quiero%20obtener%20el%20certificado%20Guardián%20del%20Ajolote"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-xl bg-white text-emerald-800 font-bold text-sm hover:bg-emerald-50 transition-colors shadow-lg"
            >
              Solicitar información
              <ArrowRight className="w-4 h-4" />
            </a>
            <Link
              to="/voluntariado"
              className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-xl bg-emerald-600/40 border border-emerald-300/40 text-white font-bold text-sm hover:bg-emerald-600/60 transition-colors"
            >
              Ver voluntariado
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
}