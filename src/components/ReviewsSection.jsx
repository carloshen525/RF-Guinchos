import React from 'react';
import { Star, ShieldCheck, HeartHandshake, BadgePercent, Quote } from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';
import { businessInfo, reviews } from '../data/content';

export default function ReviewsSection() {
  return (
    <section id="avaliacoes" className="py-20 lg:py-24 bg-[#0d0f14] text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 mb-2">
            <span className="w-2 h-2 rounded-full bg-[#E51920]" />
            <span className="text-xs sm:text-sm font-extrabold tracking-widest text-[#E51920] uppercase font-['Montserrat',sans-serif]">
              GUINCHO RF
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-black font-['Montserrat',sans-serif] tracking-tight text-white uppercase leading-tight">
            O que nossos clientes dizem
          </h2>

          <p className="mt-3 text-base sm:text-lg text-neutral-300 leading-relaxed font-normal">
            A satisfação e a segurança de quem confia no Guincho RF são nossa maior prioridade.
          </p>
        </div>

        {/* Google Reviews Badge Showcase Card */}
        <div className="max-w-3xl mx-auto bg-gradient-to-b from-[#141822] to-[#0c0e14] border border-neutral-800 rounded-3xl p-6 sm:p-10 shadow-2xl text-center">
          
          {/* Rating Header */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-neutral-900 border border-neutral-700/80 mb-6">
            <img 
              src="https://www.google.com/favicon.ico" 
              alt="Google" 
              className="w-4 h-4" 
              onError={(e) => { e.currentTarget.style.display = 'none'; }}
            />
            <span className="text-xs font-bold text-neutral-200">Google Avaliações</span>
          </div>

          {/* Stars */}
          <div className="flex items-center justify-center gap-1.5 text-amber-400 mb-3">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-7 h-7 sm:w-8 sm:h-8 fill-amber-400" />
            ))}
          </div>

          <div className="text-3xl sm:text-4xl font-black font-['Montserrat',sans-serif] text-white">
            {businessInfo.rating} <span className="text-sm font-semibold text-neutral-400 font-sans">/ 5,0 estrelas</span>
          </div>

          <p className="mt-2 text-sm font-bold text-amber-400">
            {businessInfo.reviewCount} avaliações no Google
          </p>

          <p className="mt-2 text-sm sm:text-base text-neutral-300 max-w-lg mx-auto">
            Atendimento elogiado pela agilidade, pontualidade, cordialidade da equipe, cuidado com o veículo e preço justo.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-8">
            <a
              href={businessInfo.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#22C55E] hover:bg-[#16A34A] text-white font-bold rounded-xl text-sm transition-all shadow-md active:scale-95 group"
            >
              <WhatsAppIcon className="w-4 h-4 text-white transition-transform group-hover:scale-110" />
              <span>Falar com o Guincho RF</span>
            </a>

            <a
              href={businessInfo.phoneCallUrl}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-neutral-800 hover:bg-neutral-700 text-white font-semibold rounded-xl text-sm transition-all border border-neutral-700"
            >
              <span>Fale Conosco: {businessInfo.phoneDisplay}</span>
            </a>
          </div>

          {/* Reviews source */}
          <div className="mt-8 pt-6 border-t border-neutral-800/80 flex items-center justify-center gap-2 text-xs text-neutral-400">
            <Star className="w-4 h-4 fill-amber-400 text-amber-400 flex-shrink-0" />
            <span>Nota e depoimentos de clientes publicados no Google.</span>
          </div>

        </div>

        {/* Customer Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-5xl mx-auto mt-12">
          {reviews.map((review) => (
            <figure
              key={review.text}
              className="bg-neutral-900/60 border border-neutral-800 rounded-2xl p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-3">
                  <div className="flex items-center gap-0.5 text-amber-400" aria-label="5 de 5 estrelas">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <Quote className="w-6 h-6 text-[#E51920]/70" aria-hidden="true" />
                </div>
                <blockquote className="text-sm sm:text-base text-neutral-200 leading-relaxed">
                  “{review.text}”
                </blockquote>
              </div>
              <figcaption className="mt-4 text-xs font-semibold uppercase tracking-wider text-neutral-400">
                {review.label}
              </figcaption>
            </figure>
          ))}
        </div>

        {/* 3 Pillars of Trust */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 max-w-5xl mx-auto">
          <div className="bg-neutral-900/60 border border-neutral-800 rounded-2xl p-5 text-center">
            <ShieldCheck className="w-8 h-8 text-[#E51920] mx-auto mb-3" />
            <h4 className="font-bold text-white text-base">Cuidado com o Veículo</h4>
            <p className="text-xs text-neutral-400 mt-1">Segurança e atenção ao seu veículo durante todo o transporte.</p>
          </div>

          <div className="bg-neutral-900/60 border border-neutral-800 rounded-2xl p-5 text-center">
            <HeartHandshake className="w-8 h-8 text-[#E51920] mx-auto mb-3" />
            <h4 className="font-bold text-white text-base">Atendimento Cordial</h4>
            <p className="text-xs text-neutral-400 mt-1">Equipe educada e atenciosa, inclusive à noite e nos finais de semana.</p>
          </div>

          <div className="bg-neutral-900/60 border border-neutral-800 rounded-2xl p-5 text-center">
            <BadgePercent className="w-8 h-8 text-[#E51920] mx-auto mb-3" />
            <h4 className="font-bold text-white text-base">Preço Justo</h4>
            <p className="text-xs text-neutral-400 mt-1">Valores acessíveis e transparentes, aprovados antes do atendimento.</p>
          </div>
        </div>

      </div>
    </section>
  );
}
