/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from "motion/react";
import { 
  CheckCircle2, 
  PlayCircle, 
  Users, 
  ShieldCheck, 
  Calendar, 
  Apple, 
  Activity, 
  Flame, 
  Clock,
  ChevronDown,
  Lock,
  ChevronLeft,
  ChevronRight
} from "lucide-react";

import ChatBot from './components/ChatBot';

export default function App() {
  const testimonials = [
    {
      name: "Maria Silva",
      location: "Maputo",
      image: "https://images.unsplash.com/photo-1531123897727-8f129e16fd3c?auto=format&fit=crop&q=60&w=300",
      quote: "Depois de 5 anos com dores nos joelhos, voltei a caminhar na marginal sem precisar de bengala. O segredo dos sucos mudou minha vida!"
    },
    {
      name: "João Pedro",
      location: "Matola",
      image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=60&w=300",
      quote: "Tentei de tudo, mas só o protocolo blindado trouxe alívio real. Recuperei minha independência para trabalhar em apenas 3 semanas."
    },
    {
      name: "Antónia Manuel",
      location: "Beira",
      image: "https://images.unsplash.com/photo-1567532939604-b6c5b0ad2e01?auto=format&fit=crop&q=60&w=300",
      quote: "Meus médicos ficaram impressionados com a minha recuperação. A inflamação sumiu e a rigidez matinal é coisa do passado."
    },
    {
      name: "Pedro Langa",
      location: "Nampula",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=60&w=300",
      quote: "Como ex-atleta, achei que a dor era o meu destino. Este guia me provou o contrário. Me sinto 10 anos mais jovem e ativo!"
    },
    {
      name: "Sofia Zandamela",
      location: "Inhambane",
      image: "https://images.unsplash.com/photo-1589156280159-27698a70f29e?auto=format&fit=crop&q=60&w=300",
      quote: "As receitas são simples e muito baratas. Em 15 dias já não sentia aquele '烧' (queimado) nas juntas das mãos ao acordar."
    },
    {
      name: "Lucas Tembe",
      location: "Xai-Xai",
      image: "https://images.unsplash.com/photo-1522529599102-193c0d76b5b6?auto=format&fit=crop&q=60&w=300",
      quote: "Finalmente um método que respeita o nosso corpo. Deixei de gastar fortunas em farmácias e hoje vivo sem dor."
    }
  ];

  const scrollToPricing = () => {
    document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 overflow-x-hidden">
      {/* Top Bar - Scarcity Trigger */}
      <div className="bg-amber-500 text-slate-900 text-center py-2.5 px-4 text-sm font-bold flex items-center justify-center gap-2">
        <Clock size={16} className="animate-pulse" />
        <span>OFERTA EXCLUSIVA: Restam apenas 12 vagas com este desconto!</span>
      </div>

      {/* Header */}
      <header className="py-4 px-6 md:px-12 flex justify-between items-center bg-white/80 backdrop-blur-md border-b border-slate-100 sticky top-0 z-50 shadow-sm">
        <div className="flex items-center gap-2">
          <ShieldCheck className="text-teal-700" size={32} />
          <span className="font-bold text-xl tracking-tight text-teal-800">ARTICULAÇÕES <span className="text-slate-500 font-light">BLINDADAS</span></span>
        </div>
        <a 
          href="https://pay.kambafy.com/checkout/b700335e-f8a0-432e-9739-2cba0d864cb5"
          className="hidden md:block bg-teal-700 hover:bg-teal-800 text-white px-6 py-2 rounded-full font-semibold transition-all text-sm uppercase tracking-wider"
        >
          Garantir Acesso
        </a>
      </header>

      {/* Hero Section - ATTENTION */}
      <section className="relative pt-20 pb-32 px-6 overflow-hidden min-h-[80vh] flex items-center">
        {/* New Attractive Background */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1594381898411-846e7d193883?auto=format&fit=crop&q=70&w=1600" 
            alt="Fundo Saúde" 
            className="w-full h-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-teal-50/90 via-white/40 to-slate-50" />
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="inline-block bg-teal-100 text-teal-800 px-4 py-1.5 rounded-full text-xs font-bold mb-6 tracking-widest uppercase shadow-sm">
              Método 100% Organico & Comprovado
            </span>
            <h1 className="text-5xl md:text-7xl font-black text-slate-900 leading-[1.1] mb-8">
              Aposte na Liberdade: <span className="text-teal-700">Diga Adeus às Dores</span> nas Articulações hoje!
            </h1>
            <p className="text-xl md:text-2xl text-slate-600 mb-12 max-w-2xl mx-auto leading-relaxed font-medium">
              Recupere a alegria de se movimentar sem limitações com o guia que está devolvendo a mobilidade a milhares de pessoas em 30 dias.
            </p>
            
            <div className="flex flex-col gap-8 justify-center items-center">
              <motion.a 
                href="https://pay.kambafy.com/checkout/b700335e-f8a0-432e-9739-2cba0d864cb5"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ 
                  opacity: 1, 
                  scale: [1, 1.02, 1],
                  boxShadow: [
                    "0 20px 50px rgba(245,158,11,0.3)",
                    "0 20px 70px rgba(245,158,11,0.6)",
                    "0 20px 50px rgba(245,158,11,0.3)"
                  ]
                }}
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.96 }}
                transition={{ 
                  scale: {
                    duration: 2, 
                    repeat: Infinity,
                    ease: "easeInOut"
                  }
                }}
                onClick={() => {
                  try {
                    const audio = new Audio('https://www.soundjay.com/buttons/sounds/button-37.mp3');
                    audio.volume = 0.3;
                    audio.play();
                  } catch (e) {
                    // Silently fail if audio is blocked
                  }
                }}
                className="w-full md:w-auto bg-amber-500 hover:bg-amber-400 text-slate-900 px-8 md:px-16 py-5 md:py-8 rounded-2xl md:rounded-[2rem] text-xl md:text-4xl font-black transition-all flex items-center justify-center gap-4 md:gap-6 group cursor-pointer shadow-2xl"
              >
                QUERO MEU PROTOCOLO AGORA
                <Flame size={32} className="md:w-10 md:h-10 group-hover:animate-bounce" />
              </motion.a>
              
              <div className="flex flex-wrap justify-center items-center gap-8 mt-4">
                <div className="flex items-center gap-2 text-slate-600 font-bold">
                  <CheckCircle2 size={18} className="text-teal-600" />
                  <span>Acesso Imediato</span>
                </div>
                <div className="flex items-center gap-2 text-slate-600 font-bold">
                  <CheckCircle2 size={18} className="text-teal-600" />
                  <span>Pagamento via M-PESA / E-MOLA</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* VSL Section - INTEREST */}
      <section className="bg-white py-24 px-6 border-y border-slate-100">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black mb-4 text-slate-800">PASSO A PASSO PARA A CURA</h2>
            <p className="text-slate-500 text-lg">Assista o vídeo abaixo para entender como blindar as suas juntas.</p>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="aspect-[16/10] w-full bg-slate-900 rounded-[2rem] overflow-hidden shadow-2xl relative border-8 border-white"
          >
            {/* YouTube Embed - Substitua o ID 'dQw4w9WgXcQ' pelo ID do seu vídeo */}
            <iframe 
              className="w-full h-full"
              src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=0&rel=0&modestbranding=1" 
              title="Vídeo de Apresentação ARTICULAÇÕES BLINDADAS"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
              allowFullScreen
            ></iframe>
          </motion.div>
        </div>
      </section>

      {/* Benefits - DESIRE */}
      <section className="py-24 px-6 bg-slate-50" id="benefits">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <motion.span 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-teal-700 font-black tracking-widest uppercase text-sm mb-4 block"
            >
              TRANSFORMAÇÃO COMPLETA
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-black text-slate-800"
            >
              O que você vai dominar
            </motion.h2>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: <Flame className="text-orange-500" size={32} />,
                title: "Protocolo Anti-Inflamatório",
                desc: "As receitas africanas e naturais mais poderosas para desinflamar as juntas em dias."
              },
              {
                icon: <Calendar className="text-blue-500" size={32} />,
                title: "Plano de 30 Dias",
                desc: "Um roteiro detalhado do que comer e como agir para regenerar sua mobilidade passo a passo."
              },
              {
                icon: <Apple className="text-green-500" size={32} />,
                title: "Guia de Nutrição",
                desc: "Descubra os venenos silenciosos que você ingere e os alimentos que lubrificam suas juntas."
              },
              {
                icon: <Activity className="text-red-500" size={32} />,
                title: "Manual de Exercícios",
                desc: "Movimentos leves de casa que ativam a regeneração da cartilagem sem causar novas dores."
              }
            ].map((benefit, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white p-10 rounded-3xl shadow-xl border border-white hover:border-teal-100 hover:shadow-teal-900/5 transition-all"
              >
                <div className="mb-6 p-4 bg-slate-50 rounded-2xl w-fit">
                  {benefit.icon}
                </div>
                <h3 className="text-xl font-black mb-4 text-slate-800 leading-tight">{benefit.title}</h3>
                <p className="text-slate-500 leading-relaxed text-sm font-medium">
                  {benefit.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section - NEW GRID SOCIAL PROOF */}
      <section className="py-24 px-6 bg-white overflow-hidden">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-teal-700 font-black tracking-widest uppercase text-sm mb-4 block">COMUNIDADE BLINDADA</span>
            <h2 className="text-4xl md:text-5xl font-black text-slate-800 tracking-tight">O que dizem os nossos alunos</h2>
            <p className="text-slate-500 mt-4 text-lg">Resultados reais de pessoas que decidiram retomar a vida sem dor.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimony, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-slate-50 p-8 rounded-[2.5rem] border border-slate-100 flex flex-col shadow-sm hover:shadow-xl transition-all duration-300 group relative"
              >
                {/* 5 Stars Rating Indicator */}
                <div className="flex gap-1 text-amber-400 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Flame key={i} size={16} fill="currentColor" />
                  ))}
                </div>

                <p className="text-slate-700 italic font-medium leading-relaxed mb-8 flex-grow">
                  "{testimony.quote}"
                </p>
                
                <div className="flex items-center gap-4 mt-auto border-t border-slate-200 pt-6">
                  <div className="relative">
                    <img 
                      src={testimony.image} 
                      alt={testimony.name} 
                      className="w-14 h-14 rounded-2xl object-cover border-2 border-white shadow-md group-hover:scale-110 transition-transform"
                    />
                    <div className="absolute -top-1 -right-1 bg-green-500 text-white p-0.5 rounded-full border-2 border-white">
                      <CheckCircle2 size={12} fill="currentColor" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-black text-slate-800 text-base">{testimony.name}</h3>
                    <div className="flex items-center gap-2">
                       <p className="text-slate-400 font-bold text-xs uppercase tracking-tighter">{testimony.location}</p>
                       <span className="text-[10px] bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-black uppercase">Compra Verificada</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-16 text-center">
             <a 
               href="https://pay.kambafy.com/checkout/b700335e-f8a0-432e-9739-2cba0d864cb5"
               className="inline-flex items-center gap-3 text-teal-600 font-black hover:text-teal-700 transition-colors uppercase tracking-widest text-sm"
             >
               Ver mais histórias de sucesso
               <ChevronDown size={20} className="-rotate-90" />
             </a>
          </div>
        </div>
      </section>

      {/* Science & Authority Section */}
      <section className="bg-teal-900 py-32 px-6 text-white overflow-hidden relative">
        {/* Subtle grid pattern */}
        <div className="absolute inset-0 opacity-5 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
        
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-black mb-10 leading-tight">
              Baseado na Ciência, <br/>
              <span className="text-teal-400 italic font-light">Validado por Natureza</span>
            </h2>
            <div className="space-y-8">
              <div className="flex gap-5">
                <div className="flex-shrink-0 w-12 h-12 bg-teal-800 rounded-2xl flex items-center justify-center border border-teal-700 shadow-xl">
                  <CheckCircle2 size={28} className="text-teal-400" />
                </div>
                <p className="text-teal-50 text-lg leading-relaxed">
                  Métodos fundamentados em estudos de bioquímica nutricional e medicina regenerativa ancestral.
                </p>
              </div>
              <div className="flex gap-5">
                <div className="flex-shrink-0 w-12 h-12 bg-teal-800 rounded-2xl flex items-center justify-center border border-teal-700 shadow-xl">
                  <CheckCircle2 size={28} className="text-teal-400" />
                </div>
                <p className="text-teal-50 text-lg leading-relaxed">
                  Sem químicos, sem drogas sintéticas. Apenas o que a terra oferece para a sua saúde.
                </p>
              </div>
            </div>
            
            <div className="mt-16 flex items-center gap-6 bg-teal-800/40 p-6 rounded-3xl border border-white/5">
              <img 
                src="https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=75&w=400" 
                alt="Dr. Carlos Mendes" 
                className="w-24 h-24 rounded-2xl border-4 border-teal-600 object-cover shadow-2xl"
              />
              <div>
                <p className="font-black text-2xl text-white">Dr. Carlos Mendes</p>
                <p className="text-teal-400 font-bold uppercase tracking-widest text-xs">Especialista em Saúde Natural</p>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <div className="bg-white/10 backdrop-blur-xl p-2 rounded-[3rem] border border-white/20 shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1530026405186-ed1f139313f8?auto=format&fit=crop&q=60&w=800" 
                alt="Laboratório Natural" 
                className="rounded-[2.6rem] opacity-90 grayscale-[20%] brightness-110 shadow-inner"
              />
            </div>
            {/* Floating Badge */}
            <div className="absolute -bottom-12 -left-8 bg-white text-teal-900 p-8 rounded-[2rem] shadow-[0_30px_60px_rgba(0,0,0,0.3)] flex items-center gap-5 border-b-8 border-teal-600">
              <ShieldCheck size={48} className="text-teal-600" />
              <div>
                <p className="font-black text-3xl">LIVRE DE DORES</p>
                <p className="font-extrabold text-sm tracking-[0.2em] text-slate-400 uppercase">Ou seu dinheiro de volta</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing/Checkout - ACTION */}
      <section className="py-32 px-6 relative overflow-hidden" id="pricing">
        <div className="max-w-2xl mx-auto relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-[3rem] p-12 md:p-20 shadow-[0_40px_100px_rgba(0,0,0,0.1)] text-center relative border-4 border-teal-600 overflow-hidden"
          >
            {/* Pop of excitement */}
            <div className="absolute top-0 right-0 bg-teal-600 text-white px-10 py-3 rounded-bl-[2rem] font-black uppercase text-sm tracking-widest">
              OFERTA DE HOJE
            </div>

            <h2 className="text-4xl font-black text-slate-800 mb-4 tracking-tighter">PROTOCOLADO BLINDADO</h2>
            <p className="text-slate-400 mb-12 font-bold uppercase tracking-wider text-sm">Acesso Total + 3 Bônus Exclusivos</p>
            
            <div className="bg-slate-50 p-10 rounded-[2.5rem] mb-12 border border-slate-100">
              <div className="flex flex-col items-center">
                <span className="text-slate-300 line-through text-2xl font-bold mb-2 tracking-tighter">De MT 697,00</span>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-black text-slate-400 uppercase">Por</span>
                  <span className="text-6xl md:text-8xl font-black text-teal-700 tracking-tighter">MT 299,00</span>
                </div>
                <span className="text-teal-600 text-lg mt-4 font-black bg-teal-50 px-6 py-2 rounded-full uppercase tracking-widest text-xs">
                  Pagamento Único - Vitalício
                </span>
              </div>
            </div>

            <div className="space-y-5 mb-14 px-4 overflow-hidden">
              {[
                "Guia Completo Articulações Blindadas",
                "Bônus #1: O Segredo dos Sucos Africanos",
                "Bônus #2: Cronograma de Recuperação Acelerada",
                "Certificado de Conclusão & Suporte VIP",
                "Acesso em Qualquer Dispositivo"
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-4 text-slate-700 font-bold text-left text-lg">
                  <div className="bg-teal-100 p-1 rounded-full">
                    <CheckCircle2 size={24} className="text-teal-600 flex-shrink-0" />
                  </div>
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <a 
              href="https://pay.kambafy.com/checkout/b700335e-f8a0-432e-9739-2cba0d864cb5"
              className="w-full bg-amber-500 hover:bg-amber-600 text-slate-900 py-8 rounded-3xl text-3xl font-black transition-all transform hover:scale-[1.02] active:scale-95 shadow-[0_20px_60px_rgba(245,158,11,0.4)] flex items-center justify-center gap-4 mb-8"
            >
              LIBERAR MEU ACESSO
              <ChevronDown size={32} className="-rotate-90 animate-pulse" />
            </a>

            <div className="flex flex-col items-center gap-4">
              <div className="flex items-center justify-center gap-2 text-slate-400 text-sm font-black uppercase tracking-[0.2em]">
                <Lock size={16} />
                Ambiente de Pagamento Seguro
              </div>
              <div className="flex gap-4 items-center opacity-70">
                 <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/cc/M-PESA_LOGO-01.svg/1200px-M-PESA_LOGO-01.svg.png" alt="M-Pesa" className="h-6" />
                 <span className="font-black text-slate-400 text-xs tracking-tighter">E-MOLA</span>
                 <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Visa_Inc._logo.svg/2560px-Visa_Inc._logo.svg.png" alt="Visa" className="h-4" />
              </div>
            </div>
          </motion.div>
          
          <div className="mt-16 text-center">
            <p className="text-slate-500 text-base font-medium max-w-lg mx-auto">
              Sua satisfação é o nosso compromisso. Se em 7 dias você não estiver impressionado com os resultados, nós devolveremos cada centavo.
            </p>
          </div>
        </div>
      </section>

      {/* Floating Action Button */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 2, duration: 0.5 }}
        className="fixed bottom-6 left-6 z-[60] md:bottom-10 md:left-10"
      >
        <a 
          href="https://pay.kambafy.com/checkout/b700335e-f8a0-432e-9739-2cba0d864cb5"
          className="group bg-amber-500 hover:bg-amber-600 text-slate-900 px-6 py-4 rounded-2xl font-black shadow-[0_20px_40px_rgba(245,158,11,0.4)] flex items-center gap-3 transition-all hover:-translate-y-1 active:scale-95"
        >
          <span className="hidden md:inline">QUERO MEU ACESSO</span>
          <Flame size={24} className="group-hover:animate-bounce" />
        </a>
      </motion.div>

      {/* FAQ Section */}
      <section className="py-24 px-6 bg-slate-50">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-teal-700 font-black tracking-widest uppercase text-sm mb-4 block">DÚVIDAS FREQUENTES</span>
            <h2 className="text-4xl font-black text-slate-800 tracking-tight">Perguntas Comuns</h2>
          </div>

          <div className="space-y-6">
            {[
              {
                q: "O Protocolo funciona para qualquer idade?",
                a: "Sim! O método foi desenhado para ser seguro tanto para jovens ativos quanto para idosos que buscam recuperar a mobilidade. As receitas e exercícios são de baixo impacto e naturais."
              },
              {
                q: "Em quanto tempo verei resultados?",
                a: "Muitos alunos relatam alívio significativo já na primeira semana. No entanto, o protocolo completo é desenhado para uma transformação profunda em 30 dias."
              },
              {
                q: "Preciso comprar ingredientes caros?",
                a: "De forma alguma. Todos os ingredientes sugeridos são facilmente encontrados em mercados locais ou lojas de produtos naturais, sendo muito mais acessíveis que medicamentos convencionais."
              },
              {
                q: "Como recebo o acesso ao guia?",
                a: "Imediatamente após a confirmação do pagamento via Kambafy (M-Pesa, E-Mola ou Cartão), você receberá um e-mail com o link de acesso vitalício ao conteúdo."
              },
              {
                q: "E se eu não gostar do conteúdo?",
                a: "Oferecemos uma garantia incondicional de 7 dias. Se você não sentir melhora ou simplesmente achar que não é para você, devolvemos 100% do seu dinheiro sem perguntas."
              }
            ].map((faq, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm"
              >
                <h3 className="text-lg font-black text-slate-800 mb-3 flex items-center gap-3">
                  <div className="w-2 h-2 bg-teal-500 rounded-full" />
                  {faq.q}
                </h3>
                <p className="text-slate-500 leading-relaxed font-medium pl-5">
                  {faq.a}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <ChatBot />

      {/* Footer */}
      <footer className="bg-white py-20 px-6 border-t border-slate-100">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex items-center gap-2 justify-center mb-8">
            <ShieldCheck className="text-teal-700" size={32} />
            <span className="font-black text-slate-800 tracking-tighter text-xl">ARTICULAÇÕES <span className="font-light text-slate-400">BLINDADAS</span></span>
          </div>
          <p className="text-slate-400 text-xs max-w-3xl mx-auto leading-loose font-medium">
            © 2026 Articulações Blindadas. Todos os direitos reservados. <br/>
            Este site não é afiliado ao Google ou Facebook. Os resultados variam e dependem do metabolismo e dedicação individual. 
            Consulte sempre um profissional de saúde antes de iniciar qualquer mudança dietética ou rotina de exercícios.
          </p>
          <div className="mt-10 flex justify-center flex-wrap gap-8 text-slate-400 text-xs font-black uppercase tracking-widest">
            <a href="#" className="hover:text-teal-600 transition-colors">Privacidade</a>
            <a href="#" className="hover:text-teal-600 transition-colors">Termos</a>
            <a href="#" className="hover:text-teal-600 transition-colors">Contato</a>
          </div>
        </div>
      </footer>
    </div>

  );
}

