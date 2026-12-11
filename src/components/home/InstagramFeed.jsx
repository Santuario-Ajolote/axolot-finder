import React from 'react';
import { motion } from 'framer-motion';
import { Instagram, ExternalLink, ArrowRight } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';

const LOGO = 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/bc9c2cd23_Ajoloteverdepositivo.png';

function PostCard({ post, className = '', big = false, delay = 0 }) {
  const imgSrc = post.thumbnail_url || post.media_url;
  const isVideo = post.media_type === 'VIDEO';

  return (
    <motion.a
      href={post.permalink}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, scale: 0.94 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay }}
      className={`group relative overflow-hidden rounded-xl bg-black/20 ${className}`}
    >
      {imgSrc && (
        <img
          src={imgSrc}
          alt={post.caption?.slice(0, 80) || 'Publicación de Instagram'}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      )}

      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/5" />

      {isVideo && (
        <div className="absolute left-2 top-2 rounded-md bg-black/60 px-1.5 py-0.5 backdrop-blur-sm">
          <span className="text-[9px] font-bold uppercase tracking-wide text-white">Reel</span>
        </div>
      )}

      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-2.5 sm:p-3">
        <p className={`text-white font-medium leading-tight ${big ? 'text-[13px] sm:text-sm line-clamp-3' : 'text-[11px] line-clamp-2'}`}>
          {post.caption?.slice(0, 140) || 'Ver publicación'}
        </p>
        <span className="mb-0.5 flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-white/95 shadow">
          <ExternalLink className="h-3.5 w-3.5 text-pink-600" />
        </span>
      </div>
    </motion.a>
  );
}

export default function InstagramFeed() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ['instagram-feed'],
    queryFn: () => base44.functions.invoke('fetchInstagramFeed', {}),
    staleTime: 1000 * 60 * 15,
  });

  const posts = data?.data?.posts || [];
  const username = data?.data?.username || 'santuarioajolote';

  if (isLoading) {
    return (
      <section className="px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <div className="grid gap-2 rounded-3xl bg-gradient-to-br from-purple-700 via-pink-600 to-amber-500 p-3 sm:h-[280px] sm:grid-cols-[1.7fr_1fr]">
            <div className="h-[190px] animate-pulse rounded-xl bg-white/20 sm:h-full" />
            <div className="grid grid-cols-2 gap-2 sm:grid-rows-2">
              <div className="h-20 animate-pulse rounded-xl bg-white/20" />
              <div className="h-20 animate-pulse rounded-xl bg-white/20" />
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (isError || posts.length === 0) return null;

  const [main, ...rest] = posts;

  return (
    <section className="px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <div className="mb-4 flex items-center gap-2">
          <span className="h-6 w-2 animate-pulse rounded-full bg-pink-600" />
          <span className="text-xs font-bold uppercase tracking-widest text-pink-700">
            Redes sociales · La crónica del humedal, día a día
          </span>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="overflow-hidden rounded-3xl bg-gradient-to-br from-purple-700 via-pink-600 to-amber-500 shadow-2xl ring-2 ring-pink-400/40"
        >
          {/* Cabecera con logos */}
          <div className="flex flex-wrap items-center justify-between gap-3 px-3 py-3 sm:px-4">
            <div className="flex min-w-0 items-center gap-2.5">
              <div className="flex flex-shrink-0 items-center gap-2 rounded-2xl bg-white px-2.5 py-1.5 shadow-lg">
                <img src={LOGO} alt="Santuario Ajolote" className="h-8 w-auto max-w-[86px] object-contain" />
                <span className="h-6 w-px bg-black/10" />
                <Instagram className="h-5 w-5 text-pink-600" />
              </div>
              <div className="min-w-0">
                <p className="font-heading text-base font-black leading-tight text-white sm:text-lg">
                  Síguenos en Instagram
                </p>
                <p className="truncate text-[10px] font-bold uppercase tracking-[0.16em] text-white/90 sm:text-[11px]">
                  @{username} · La crónica del humedal, día a día
                </p>
              </div>
            </div>

            <a
              href={`https://instagram.com/${username}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-shrink-0 items-center gap-1.5 rounded-xl bg-white px-4 py-2 text-xs font-black uppercase tracking-wide text-pink-600 shadow-lg transition-transform hover:scale-105"
            >
              Seguir
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* Post principal + miniaturas */}
          <div className="grid gap-2 px-3 pb-3 sm:h-[250px] sm:grid-cols-[1.7fr_1fr] sm:gap-2.5 sm:px-4 sm:pb-4">
            <PostCard post={main} big className="h-[200px] sm:h-full" />
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-1 sm:grid-rows-2 sm:gap-2.5">
              {rest.slice(0, 2).map((post, i) => (
                <PostCard key={post.id} post={post} delay={0.1 + i * 0.08} className="h-[92px] sm:h-full" />
              ))}
            </div>
          </div>

          {/* Pie */}
          <a
            href={`https://instagram.com/${username}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between gap-2 bg-black/25 px-4 py-2.5 backdrop-blur-sm transition-colors hover:bg-black/35"
          >
            <span className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.18em] text-white sm:text-[11px]">
              <Instagram className="h-3.5 w-3.5" />
              La crónica del humedal, día a día · @{username}
            </span>
            <ArrowRight className="h-4 w-4 text-white transition-transform group-hover:translate-x-1" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}