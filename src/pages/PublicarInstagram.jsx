import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Instagram, ImagePlus, Send, AlertCircle, CheckCircle } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import SeoHead from '@/components/SEO/SeoHead';
import { getPageSeo } from '@/lib/seoConfig';
import { useLang } from '@/lib/LanguageContext';

export default function PublicarInstagram() {
  const { lang } = useLang();
  const lng = lang === 'en' ? 'en' : 'es';
  const seo = getPageSeo('home', lng);

  const draft = new URLSearchParams(window.location.search).get('borrador') === 'entrevista-bastida';
  const [imageUrl, setImageUrl] = useState(draft ? "https://media.base44.com/images/public/6a0001949163ade945a0c48b/3955abce1_LVH_01_Entrevista_Luis_Abel_Bastida.jpg" : '');
  const [caption, setCaption] = useState(draft ? "¿A quién le pertenece la memoria de Xochimilco?\n\nLuis Abel Bastida conversa con La Voz del Humedal sobre arte, extractivismo cultural, colonialismo contemporáneo y la disputa por el territorio.\n\nXochimilco: la historia no es una mercancía.\nEntrevista por Gerard Ikbal.\n\nLee la entrevista completa:\nhttps://axolotfinder.org/entrevistas/luis-abel-bastida-xochimilco\n\n#LaVozDelHumedal #Xochimilco #Arte #Cultura #SantuarioAjolote #AxolotFinder" : '');
  const imageUrls = imageUrl.split(/\r?\n/).map(x => x.trim()).filter(Boolean);
  const [tagInput, setTagInput] = useState('');
  const [publishing, setPublishing] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handlePublish = async () => {
    if (!imageUrl || !caption) {
      setError(lng === 'en' ? 'Image URL and caption are required' : 'La URL de imagen y el texto son requeridos');
      return;
    }
    setPublishing(true);
    setError(null);
    setResult(null);
    try {
      const res = await base44.functions.invoke('publishToInstagram', { image_url: imageUrls[0], image_urls: imageUrls, caption, tag_usernames: tagInput.split(/[\s,]+/).filter(Boolean) });
      if (res.data?.success) {
        setResult(res.data);
        setImageUrl('');
        setCaption('');
        setTagInput('');
      } else {
        setError(res.data?.error || 'Error desconconocido');
      }
    } catch (err) {
      const status = err?.response?.status;
      const data = err?.response?.data;
      setError(status === 401 || status === 403 ? 'Inicia sesión como administrador de AxolotFinder para publicar.' : (data?.details?.error?.message || data?.error || err.message || 'Error al publicar'));
    } finally {
      setPublishing(false);
    }
  };

  return (
    <div
      className="min-h-screen py-12 px-4 sm:px-6 bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400"
      style={{ background: 'linear-gradient(135deg, #7c3aed 0%, #ec4899 50%, #f97316 100%)' }}
    >
      <SeoHead {...seo} title="Publicar en Instagram — Santuario Ajolote" />

      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-8"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/20 backdrop-blur-sm text-white text-xs font-bold uppercase tracking-widest mb-3 ring-1 ring-white/30">
            <Instagram className="w-3.5 h-3.5" />
            Instagram
          </div>
          <h1 className="font-heading text-3xl font-bold text-white drop-shadow-sm">
            Publicar en Instagram
          </h1>
          <p className="text-sm text-white/90 mt-2">
            {lng === 'en'
              ? 'Publish directly to the @santuarioajolote Instagram account'
              : 'Publica directamente en la cuenta de Instagram @santuarioajolote'}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-xl ring-1 ring-white/40 p-6 sm:p-8 space-y-5"
        >
          <div>
            <label className="flex items-center gap-2 text-sm font-semibold text-foreground mb-2">
              <ImagePlus className="w-4 h-4 text-pink-600" />
              {lng === 'en' ? 'Image URLs' : 'URLs de imágenes (una por línea)'}
            </label>
            <textarea
              rows={4}
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="https://..."
              className="w-full px-4 py-3 rounded-xl border border-pink-200 focus:ring-2 focus:ring-pink-400 focus:border-transparent outline-none transition-all"
            />
            <p className="text-xs text-muted-foreground mt-1">
              {lng === 'en'
                ? 'Must be a public, accessible image URL'
                : 'Debe ser una URL pública y accesible de la imagen'}
            </p>
          </div>

          {imageUrl && (
            <div className="rounded-xl overflow-hidden border border-pink-100">
              <div className="grid grid-cols-3 gap-2">{imageUrls.map((url,i) => <img key={i} src={url} alt={`Imagen ${i+1}`} className="w-full h-auto" />)}</div>
            </div>
          )}

          <div>
            <label className="text-sm font-semibold text-foreground mb-2 block">
              {lng === 'en' ? 'Caption' : 'Texto de la publicación'}
            </label>
            <textarea
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              rows={4}
              placeholder={lng === 'en' ? 'Write your caption...' : 'Escribe el texto de tu publicación...'}
              className="w-full px-4 py-3 rounded-xl border border-pink-200 focus:ring-2 focus:ring-pink-400 focus:border-transparent outline-none transition-all resize-none"
            />
          </div>

          <div>
            <label htmlFor="photo-tags" className="block text-sm font-semibold mb-2">
              {lng === 'en' ? 'Tag accounts on the first photo (optional)' : 'Etiquetar cuentas en la primera foto (opcional)'}
            </label>
            <input id="photo-tags" value={tagInput} onChange={e => setTagInput(e.target.value)}
              placeholder="@cuenta1, @cuenta2" className="w-full rounded-xl border border-pink-200 px-4 py-3" />
          </div>

          {error && (
            <div className="flex items-start gap-2 p-3 rounded-xl bg-red-50 border border-red-200">
              <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-red-700">{error}</p>
            </div>
          )}

          {result && (
            <div className="flex items-start gap-2 p-3 rounded-xl bg-green-50 border border-green-200">
              <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-green-700">
                  {lng === 'en' ? 'Published successfully!' : '¡Publicado con éxito!'}
                </p>
                <p className="text-xs text-green-600">Media ID: {result.media_id}</p>
                {result.permalink && <a href={result.permalink} target="_blank" rel="noopener noreferrer">Ver publicación</a>}
              </div>
            </div>
          )}

          <button
            onClick={handlePublish}
            disabled={publishing || !imageUrls.length || imageUrls.length > 10 || !caption || !!result}
            className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 text-white font-bold hover:scale-[1.02] transition-transform disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
          >
            {publishing ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                {lng === 'en' ? 'Publishing...' : 'Publicando...'}
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                {lng === 'en' ? 'Publish to Instagram' : 'Publicar en Instagram'}
              </>
            )}
          </button>
        </motion.div>
      </div>
    </div>
  );
}