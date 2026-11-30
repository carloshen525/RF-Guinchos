import React from 'react';
import { Award, CheckCircle2, Phone, MapPin } from 'lucide-react';
import { businessInfo } from '../data/content';

export default function About() {
  return (
    <section id="sobre" className="py-20 lg:py-24 bg-[#0d0f14] text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Visual Showcase */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden border border-neutral-800 shadow-2xl bg-[#141822]">
              <img 
                src="/images/galeria/galeria-02.jpg" 
                alt="Caminhão do Guincho RF transportando uma caminhonete em Santo André" 
                width="1152"
                height="864"
                className="w-full h-80 sm:h-96 object-cover object-center filter contrast-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0d0f14] via-transparent to-transparent opacity-90" />
              
              {/* Highlight Card */}
              <div className="absolute bottom-4 left-4 right-4 bg-[#0b0c10]/95 backdrop-blur-md border border-neutral-700/80 p-4 rounded-xl shadow-lg">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#E51920] flex items-center justify-center flex-shrink-0 text-white font-bold">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-sm">Compromisso e Confiança</h3>
                    <p className="text-xs text-neutral-300">Cuidado e atenção no transporte do seu veículo.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick floating experience badge */}
            <div className="absolute -top-3 -right-3 bg-[#E51920] text-white px-4 py-2 rounded-xl shadow-lg border border-red-400/40 text-center">
              <span className="block text-xs uppercase font-extrabold tracking-wider">Aberto até</span>
              <span className="block text-lg font-black font-['Montserrat',sans-serif]">23h30</span>
            </div>
          </div>

          {/* Right Column: About Content */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            
            <div className="inline-flex items-center gap-2 mb-2">
              <span className="w-2 h-2 rounded-full bg-[#E51920]" />
              <span className="text-xs sm:text-sm font-extrabold tracking-widest text-[#E51920] uppercase font-['Montserrat',sans-serif]">
                SOBRE O GUINCHO RF
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-black font-['Montserrat',sans-serif] tracking-tight text-white leading-tight">
              Reboque com agilidade e confiança em Santo André
            </h2>

            <p className="mt-4 text-neutral-300 text-base leading-relaxed">
              O <strong className="text-white">Guincho RF</strong> é um serviço de reboque em Santo André - SP, com base na Vila Marina, dedicado a atender motoristas que precisam de ajuda com seus veículos com rapidez e segurança.
            </p>

            <p className="mt-3 text-neutral-300 text-base leading-relaxed">
              Além do reboque e da remoção de veículos, o <strong className="text-white">Guincho RF</strong> realiza o transporte de veículos especiais destinados a exposições e eventos, com cuidado, segurança e profissionalismo em cada operação.
            </p>

            <p className="mt-3 text-neutral-300 text-base leading-relaxed">
              Com nota <strong className="text-white">{businessInfo.rating}</strong> e <strong className="text-white">{businessInfo.reviewCount} avaliações</strong> no Google, a empresa é reconhecida pela pontualidade, pelo profissionalismo e pelo cuidado com o veículo. O atendimento prioriza a clareza no orçamento e a tranquilidade do cliente em cada chamado.
            </p>

            <p className="mt-3 text-neutral-300 text-base leading-relaxed">
              {businessInfo.serviceArea}
            </p>

            {/* Pillars Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
              <div className="flex items-start gap-3 bg-neutral-900/80 p-3.5 rounded-xl border border-neutral-800">
                <CheckCircle2 className="w-5 h-5 text-[#E51920] flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-bold text-white text-sm">Atendimento Rápido</h3>
                  <p className="text-xs text-neutral-400 mt-0.5">Resposta ágil e eficiente para socorrer seu veículo.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 bg-neutral-900/80 p-3.5 rounded-xl border border-neutral-800">
                <CheckCircle2 className="w-5 h-5 text-[#E51920] flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-bold text-white text-sm">Pontualidade</h3>
                  <p className="text-xs text-neutral-400 mt-0.5">Compromisso com o horário combinado com o cliente.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 bg-neutral-900/80 p-3.5 rounded-xl border border-neutral-800">
                <CheckCircle2 className="w-5 h-5 text-[#E51920] flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-bold text-white text-sm">Profissionalismo</h3>
                  <p className="text-xs text-neutral-400 mt-0.5">Atendimento cordial, educado e atencioso do início ao fim.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 bg-neutral-900/80 p-3.5 rounded-xl border border-neutral-800">
                <CheckCircle2 className="w-5 h-5 text-[#E51920] flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-bold text-white text-sm">Segurança e Preço Justo</h3>
                  <p className="text-xs text-neutral-400 mt-0.5">Cuidado com o veículo e valores acessíveis e transparentes.</p>
                </div>
              </div>
            </div>

            {/* Contact Highlight */}
            <div className="mt-8 flex flex-col sm:flex-row items-center gap-4">
              <a
                href={businessInfo.phoneCallUrl}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#E51920] hover:bg-[#c91218] text-white font-bold rounded-xl text-sm transition-all shadow-md active:scale-95"
              >
                <Phone className="w-4 h-4 fill-white" />
                <span>Ligar para o Guincho RF</span>
              </a>

              <a
                href={businessInfo.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-xs text-neutral-400 hover:text-white transition-colors"
              >
                <MapPin className="w-4 h-4 text-[#E51920] flex-shrink-0" />
                <span>{businessInfo.address}</span>
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}


