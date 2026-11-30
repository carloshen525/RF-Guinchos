import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { galleryPhotos } from '../data/content';

export default function Gallery() {
  const [activeIndex, setActiveIndex] = useState(null);
  const activePhoto = activeIndex !== null ? galleryPhotos[activeIndex] : null;
  const primaryPhotos = galleryPhotos.filter((photo) => !photo.exhibition);
  const exhibitionPhotos = galleryPhotos.filter((photo) => photo.exhibition);

  const closeLightbox = () => setActiveIndex(null);
  const showPrevious = () =>
    setActiveIndex((current) => (current - 1 + galleryPhotos.length) % galleryPhotos.length);
  const showNext = () =>
    setActiveIndex((current) => (current + 1) % galleryPhotos.length);
  const openPhoto = (photo) => setActiveIndex(galleryPhotos.indexOf(photo));

  const photoTile = (photo, extraClass = '') => (
    <figure
      key={photo.src}
      className={`group relative overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900/70 shadow-lg shadow-black/30 transition-colors duration-300 hover:border-[#E51920]/70 ${extraClass}`}
    >
      <button
        type="button"
        onClick={() => openPhoto(photo)}
        className="block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E51920] focus-visible:ring-inset"
        aria-label={`Ampliar foto: ${photo.alt}`}
      >
        <img
          src={photo.src}
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          loading="lazy"
          decoding="async"
          className="block w-full h-auto"
        />

        <span className="absolute top-3 right-3 inline-flex items-center justify-center w-9 h-9 rounded-full bg-black/60 border border-white/15 text-white backdrop-blur-sm transition-colors group-hover:bg-[#E51920] group-hover:border-[#E51920]">
          <Maximize2 className="w-4 h-4" />
        </span>

        <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 px-4 pt-10 pb-4 bg-gradient-to-t from-black/85 via-black/40 to-transparent">
          <span className="text-xs sm:text-sm font-bold text-white leading-snug">
            {photo.caption}
          </span>
          <span className="text-[10px] font-semibold uppercase tracking-wider text-neutral-300 whitespace-nowrap">
            Ampliar
          </span>
        </span>
      </button>
    </figure>
  );

  useEffect(() => {
    if (activeIndex === null) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') closeLightbox();
      if (event.key === 'ArrowLeft') showPrevious();
      if (event.key === 'ArrowRight') showNext();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex]);

  return (
    <section id="galeria" className="py-20 lg:py-24 bg-[#0a0c10] text-white relative overflow-hidden border-y border-neutral-900/70">
      <div className="absolute -top-32 right-0 w-96 h-96 bg-[#E51920]/10 blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 mb-2">
            <span className="w-2 h-2 rounded-full bg-[#E51920]" />
            <span className="text-xs sm:text-sm font-extrabold tracking-widest text-[#E51920] uppercase font-['Montserrat',sans-serif]">
              GALERIA DE SERVIÇOS
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-black font-['Montserrat',sans-serif] tracking-tight text-white uppercase leading-tight">
            Nosso trabalho na prática
          </h2>

          <p className="mt-3 text-base sm:text-lg text-neutral-300 leading-relaxed font-normal">
            Confira alguns dos serviços realizados pela equipe Guincho RF.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 sm:gap-5 items-start">
          {primaryPhotos.map((photo, index) =>
            photoTile(
              photo,
              `${index < 2 ? 'lg:col-span-3' : 'lg:col-span-2'} ${
                index === primaryPhotos.length - 1 ? 'sm:col-span-2 lg:col-span-2' : ''
              }`
            )
          )}
        </div>

        <div id="exposicoes" className="mt-14 sm:mt-16 scroll-mt-24">
          <div className="max-w-3xl mb-8">
            <div className="inline-flex items-center gap-2 mb-2">
              <span className="w-2 h-2 rounded-full bg-[#E51920]" />
              <span className="text-xs sm:text-sm font-extrabold tracking-widest text-[#E51920] uppercase font-['Montserrat',sans-serif]">
                EXPOSIÇÕES E EVENTOS
              </span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-black font-['Montserrat',sans-serif] tracking-tight text-white uppercase leading-tight">
              Transporte de veículos especiais
            </h3>

            <p className="mt-3 text-base sm:text-lg text-neutral-300 leading-relaxed font-normal">
              Realizamos o transporte de veículos especiais destinados a exposições e eventos, com cuidado,
              segurança e profissionalismo em cada operação.
            </p>
          </div>

          <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 sm:gap-5">
            {exhibitionPhotos.map((photo) => (
              <div key={photo.src} className="mb-4 sm:mb-5 break-inside-avoid">
                {photoTile(photo)}
              </div>
            ))}
          </div>
        </div>
      </div>

      {activePhoto && (
        <div
          className="fixed inset-0 z-[100] bg-[#050608] flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label="Foto ampliada da galeria"
          onClick={closeLightbox}
        >
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              closeLightbox();
            }}
            className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20 inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/10 hover:bg-[#E51920] border border-white/20 text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            aria-label="Fechar foto ampliada"
            autoFocus
          >
            <X className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              showPrevious();
            }}
            className="hidden sm:inline-flex absolute top-1/2 -translate-y-1/2 left-3 sm:left-6 z-20 items-center justify-center w-11 h-11 rounded-full bg-white/10 hover:bg-[#E51920] border border-white/20 text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            aria-label="Foto anterior"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              showNext();
            }}
            className="hidden sm:inline-flex absolute top-1/2 -translate-y-1/2 right-3 sm:right-6 z-20 items-center justify-center w-11 h-11 rounded-full bg-white/10 hover:bg-[#E51920] border border-white/20 text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            aria-label="Próxima foto"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          <figure
            className="relative max-w-6xl w-full flex flex-col items-center gap-4"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={activePhoto.src}
              alt={activePhoto.alt}
              className="max-h-[78vh] w-auto max-w-full object-contain rounded-xl shadow-2xl shadow-black/60"
            />
            <figcaption className="text-center">
              <span className="block text-sm sm:text-base font-bold text-white">{activePhoto.caption}</span>
              <span className="mt-1 block text-xs text-neutral-400">
                {activeIndex + 1} de {galleryPhotos.length}
              </span>
            </figcaption>

            <div className="flex items-center justify-center gap-4 sm:hidden">
              <button
                type="button"
                onClick={showPrevious}
                className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/10 border border-white/20 text-white transition-colors active:bg-[#E51920] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                aria-label="Foto anterior"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                type="button"
                onClick={showNext}
                className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/10 border border-white/20 text-white transition-colors active:bg-[#E51920] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                aria-label="Próxima foto"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>
          </figure>
        </div>
      )}
    </section>
  );
}
