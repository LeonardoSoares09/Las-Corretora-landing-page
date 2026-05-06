import React, { useState, useRef } from 'react';
import emailjs from '@emailjs/browser';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function Home() {
  const [formStatus, setFormStatus] = useState(null); // null | 'sending' | 'success' | 'error'
  const formRef = useRef(null);

  const handlePhoneMask = (e) => {
    let v = e.target.value.replace(/\D/g, '');
    if (v.length > 11) v = v.slice(0, 11);
    if (v.length > 6) {
      v = `(${v.slice(0, 2)}) ${v.slice(2, 7)}-${v.slice(7)}`;
    } else if (v.length > 2) {
      v = `(${v.slice(0, 2)}) ${v.slice(2)}`;
    } else if (v.length > 0) {
      v = `(${v}`;
    }
    e.target.value = v;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormStatus('sending');
    try {
      await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        formRef.current,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );
      setFormStatus('success');
      formRef.current.reset();
      setTimeout(() => setFormStatus(null), 5000);
    } catch (err) {
      console.error('EmailJS Error:', err);
      setFormStatus('error');
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header variant="light" />
      <div className="flex-1">
        <main className="pt-20">
          {/* Hero Section */}
          <section className="relative min-h-[921px] flex items-center overflow-hidden">
            <div className="absolute inset-0 z-0">
              <img className="w-full h-full object-cover brightness-[0.85]"
                alt="Happy multi-generational family sitting in a premium modern white SUV"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDAGXKKX3VaE9N5YEMIEvthx9ywN_MNDqPvqEzLTvV9aDYCqlYiUFUUVCXTbJo2ZiWwIlhiZxP93pVRLaBsVNWmUSApj9pnrvj_hAOFFToD2nVWY4vyP6501lDiT5mZHmgtIqhSxvvSCDSGiHw5CZyVdliKG3CPeVx-CPLmEGZrFPpGFvy2Fwd6npGfOtbONcsqMBXO_K-YxLbkvzmoJavSnJsmmCVZ0gjf0WCdNyuCTsJnQA4Shz5-7LVIK4pxc1atPKpWxmO-RVYh" />
              <div className="absolute inset-0 bg-gradient-to-r from-primary/80 to-transparent"></div>
            </div>
            <div className="relative z-10 max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 py-20 items-center">
              <div className="text-white space-y-6">
                <h1 className="text-5xl md:text-7xl font-extrabold font-headline leading-tight tracking-tight">
                  Cote rápido. Proteja fácil. <br />
                  <span className="text-secondary-fixed">Las Corretora de Seguros.</span>
                </h1>
                <p className="text-xl text-surface-container-low max-w-xl leading-relaxed">
                  Cotações gratuitas em minutos com acesso às principais seguradoras do Brasil. Encontramos o melhor valor com nossa equipe.
                </p>
                <div className="pt-6">
                  <p className="text-xs font-label uppercase tracking-widest text-white/60 mb-3">Seguradoras parceiras</p>
                  <div className="flex flex-wrap items-center gap-4">
                    {[
                      { name: 'Allianz', color: '#003781' },
                      { name: 'Bradesco', color: '#CC092F' },
                      { name: 'HDI', color: '#006E46' },
                      { name: 'Porto', color: '#0054A6' },
                      { name: 'Azul', color: '#0072CE' },
                      { name: 'Yellow', color: '#FFD100' },
                    ].map((brand) => (
                      <span key={brand.name}
                        className="bg-white/15 backdrop-blur-sm text-white text-sm font-bold font-headline px-4 py-2 rounded-lg border border-white/20"
                        style={{ borderLeftColor: brand.color, borderLeftWidth: '3px' }}>
                        {brand.name}
                      </span>
                    ))}
                    <span className="text-white/50 text-sm font-label">e outras</span>
                  </div>
                </div>
              </div>
              {/* Quick Quote Form */}
              <div className="bg-surface-container-lowest p-8 rounded-2xl shadow-2xl border border-white/20 backdrop-blur-md">
                <h3 className="text-2xl font-bold font-headline text-primary mb-6">Cotação Relâmpago</h3>
                <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-label text-on-surface-variant mb-1">Tipo de Seguro</label>
                    <select name="Tipo_de_Seguro" required className="w-full bg-surface-container-low border-none rounded-xl py-3 px-4 focus:ring-2 focus:ring-secondary text-primary font-medium">
                      <option value="Automóvel">Automóvel</option>
                      <option value="Vida">Vida</option>
                      <option value="Residencial">Residencial</option>
                      <option value="Transportes">Transportes</option>
                    </select>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-label text-on-surface-variant mb-1">Nome Completo</label>
                      <input name="Nome_Completo" required className="w-full bg-surface-container-low border-none rounded-xl py-3 px-4 focus:ring-2 focus:ring-secondary" placeholder="Seu nome" type="text" />
                    </div>
                    <div>
                      <label className="block text-sm font-label text-on-surface-variant mb-1">Telefone / WhatsApp</label>
                      <input name="Telefone_WhatsApp" required className="w-full bg-surface-container-low border-none rounded-xl py-3 px-4 focus:ring-2 focus:ring-secondary" placeholder="(00) 00000-0000" type="tel" onInput={handlePhoneMask} />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-label text-on-surface-variant mb-1">E-mail</label>
                    <input name="Email" required className="w-full bg-surface-container-low border-none rounded-xl py-3 px-4 focus:ring-2 focus:ring-secondary" placeholder="seu@email.com" type="email" />
                  </div>

                  {formStatus === 'success' && (
                    <div className="bg-[#6bfe9c]/20 text-[#006d37] p-4 rounded-xl font-label font-bold text-center border border-[#6bfe9c]">
                      Formulário enviado com sucesso! Responderemos em breve.
                    </div>
                  )}
                  {formStatus === 'error' && (
                    <div className="bg-red-100 text-red-700 p-4 rounded-xl font-label font-bold text-center border border-red-300">
                      Ocorreu um erro ao enviar. Tente novamente mais tarde.
                    </div>
                  )}

                  <button type="submit" disabled={formStatus === 'sending'} className="w-full bg-secondary text-on-secondary py-4 rounded-xl font-extrabold font-headline text-lg hover:brightness-110 transition-all shadow-lg shadow-secondary/20 uppercase tracking-wide disabled:opacity-50">
                    {formStatus === 'sending' ? 'ENVIANDO...' : 'RECEBER MINHA COTAÇÃO GRÁTIS'}
                  </button>
                </form>
              </div>
            </div>
          </section>

          {/* Insurance Cards */}
          <section className="py-24 max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <span className="text-secondary font-label font-bold tracking-widest uppercase text-sm">Nossas Soluções</span>
              <h2 className="text-4xl font-extrabold font-headline text-primary mt-2">Proteção Completa para Você e sua Empresa</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { icon: 'directions_car', title: 'Automóvel', desc: 'Cobertura total contra roubos, furtos e assistência 24h em todo Brasil.' },
                { icon: 'favorite', title: 'Vida', desc: 'Segurança financeira para quem você ama, com assistência funeral e invalidez.' },
                { icon: 'home', title: 'Residencial', desc: 'Proteja seu lar contra incêndios, danos elétricos e receba serviços de chaveiro.' },
                { icon: 'local_shipping', title: 'Transportes', desc: 'Logística segura para cargas nacionais e internacionais com as melhores taxas.' },
              ].map((card) => (
                <div key={card.title} className="group bg-surface-container-low p-8 rounded-2xl transition-all hover:-translate-y-2 hover:bg-white hover:shadow-xl hover:shadow-primary/5">
                  <div className="w-14 h-14 bg-primary-container text-secondary-fixed rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <span className="material-symbols-outlined text-3xl">{card.icon}</span>
                  </div>
                  <h4 className="text-xl font-bold font-headline text-primary mb-3">{card.title}</h4>
                  <p className="text-on-surface-variant text-sm mb-6 leading-relaxed">{card.desc}</p>
                  <a href="https://wa.me/555199545576?text=Ol%C3%A1%21%20Vi%20as%20solu%C3%A7%C3%B5es%20no%20site%20e%20gostaria%20de%20cotar%20este%20seguro." target="_blank" rel="noopener noreferrer" className="inline-flex w-fit items-center text-secondary font-bold font-label group/btn">
                    Cote Este Seguro <span className="material-symbols-outlined ml-2 group-hover/btn:translate-x-1 transition-transform">arrow_forward</span>
                  </a>
                </div>
              ))}
            </div>
          </section>

          {/* Consorcio PortoBank Promo */}
          <section className="pb-24 pt-8 max-w-7xl mx-auto px-6">
            <div className="bg-gradient-to-br from-[#002f6c] to-[#004f9e] rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden flex flex-col md:flex-row items-center gap-8 border border-white/10">
              <div className="absolute top-0 right-0 p-8 opacity-10 transform translate-x-4 -translate-y-4">
                <span className="material-symbols-outlined text-9xl">maps_home_work</span>
              </div>
              <div className="relative z-10 flex-1 text-white space-y-6">
                <div className="flex items-center gap-2 mb-2">
                  <span className="material-symbols-outlined text-3xl">account_balance</span>
                  <span className="text-xl font-bold font-headline tracking-wide">Consórcio PortoBank</span>
                </div>

                <h2 className="text-4xl md:text-5xl font-extrabold font-headline leading-tight tracking-tight">
                  Cuidado que transforma sonho em <span className="text-blue-200">conquista.</span>
                </h2>

                <p className="text-xl font-medium text-white/90">
                  Parcelas 45% menores até a contemplação
                </p>

                <div className="flex flex-wrap gap-4 pt-2">
                  <span className="px-5 py-2 rounded-full font-bold font-label text-sm border-2 border-white text-white">sem entrada</span>
                  <span className="px-5 py-2 rounded-full font-bold font-label text-sm border-2 border-white text-white">sem juros</span>
                </div>

                <div className="bg-white text-[#002f6c] px-6 py-4 rounded-xl inline-block shadow-lg font-bold font-headline mt-6 relative">
                  <span className="absolute -top-3 -right-3 text-2xl">✨</span>
                  Cliente Porto tem <br />
                  <span className="text-blue-600 text-2xl font-black leading-tight">10% de DESCONTO</span> <br />
                  na taxa administrativa!
                </div>
              </div>

              <div className="relative z-10 md:w-auto flex flex-col pl-0 mt-8 md:mt-0 w-full md:w-fit">
                <a href="https://wa.me/555199545576?text=Ol%C3%A1%21%20Gostaria%20de%20fazer%20meu%20cons%C3%B3rcio%20da%20PortoBank%20com%20voc%C3%AAs." target="_blank" rel="noopener noreferrer"
                  className="bg-secondary text-on-secondary px-8 py-5 rounded-xl font-extrabold font-headline text-lg shadow-xl shadow-secondary/20 hover:scale-105 transition-transform text-center flex items-center justify-center gap-2">
                  Faça seu consórcio conosco
                  <span className="material-symbols-outlined">arrow_forward</span>
                </a>
              </div>
            </div>
          </section>

          {/* Benefits Grid */}
          <section className="bg-primary py-24">
            <div className="max-w-7xl mx-auto px-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                {[
                  { icon: 'bolt', title: 'Rapidez', desc: 'Receba propostas comparativas em até 30 minutos.' },
                  { icon: 'shield', title: 'Ótimas coberturas', desc: 'Parceria com as maiores e mais sólidas seguradoras do mercado.' },
                  { icon: 'trending_down', title: 'Melhores Valores', desc: 'Tecnologia que busca o menor custo-benefício real.' },
                  { icon: 'support_agent', title: 'Suporte', desc: 'Especialistas prontos para te atender a qualquer momento.' },
                ].map((item) => (
                  <div key={item.title} className="flex flex-col items-center text-center space-y-4">
                    <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center text-secondary-fixed">
                      <span className="material-symbols-outlined text-4xl">{item.icon}</span>
                    </div>
                    <h5 className="text-white font-headline font-bold text-lg">{item.title}</h5>
                    <p className="text-surface-variant text-sm">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Process Steps */}
          <section className="py-24 max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-extrabold font-headline text-primary">Como funciona o processo?</h2>
              <p className="text-on-surface-variant mt-4">Simples, direto e sem burocracia desnecessária.</p>
            </div>
            <div className="relative flex flex-col md:flex-row items-center justify-between gap-12">
              <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-surface-container-high -z-10"></div>
              {[
                { num: '01', title: 'Preencha seus dados', desc: 'Leva menos de 1 minuto em nosso formulário.' },
                { num: '02', title: 'Receba propostas', desc: 'Nossa equipe analisa as 17+ seguradoras.' },
                { num: '03', title: 'Escolha e feche', desc: 'Selecione o plano ideal e fique protegido.' },
              ].map((step) => (
                <div key={step.num} className="flex-1 text-center group">
                  <div className="w-20 h-20 bg-white border-4 border-surface-container-high rounded-full flex items-center justify-center mx-auto mb-6 group-hover:border-secondary transition-colors">
                    <span className="text-2xl font-black font-headline text-primary">{step.num}</span>
                  </div>
                  <h4 className="font-headline font-bold text-xl text-primary mb-2">{step.title}</h4>
                  <p className="text-on-surface-variant text-sm">{step.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Testimonials */}
          <section className="py-24 bg-surface-container-low overflow-hidden">
            <div className="max-w-7xl mx-auto px-6">
              <div className="flex items-center justify-between mb-16 flex-wrap gap-4">
                <div>
                  <h2 className="text-4xl font-extrabold font-headline text-primary">O que dizem nossos clientes</h2>
                  <div className="flex items-center gap-2 mt-3">
                    <div className="flex text-secondary-container">
                      {[...Array(5)].map((_, i) => (
                        <span key={i} className="material-symbols-outlined text-lg" style={{ fontVariationSettings: '"FILL" 1' }}>star</span>
                      ))}
                    </div>
                    <span className="text-on-surface-variant text-sm font-label">5,0 — 4 avaliações no Google</span>
                  </div>
                </div>
                <a href="https://www.google.com/search?q=las+corretora+de+seguros#lrd=0x951983494b00afb5:0xf0ce62f8af80f906,1" target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-bold font-label text-primary hover:text-secondary transition-colors">
                  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4" /><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" /><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" /><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" /></svg>
                  Ver avaliações no Google
                </a>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { name: 'Leandro Simões', initial: 'L', color: '#4285F4', text: '"Qualidade excelente, atendimento foi muito rápido e competente. Recomendarei para meus familiares!"' },
                  { name: 'Julio Gomes Almeida', initial: 'J', color: '#34A853', text: '"Processo 100% digital e rápido. Cotei meu seguro residencial e fechei no mesmo dia pelo whatsapp."' },
                  { name: 'Leonardo Soares da Silva', initial: 'L', color: '#EA4335', text: '"O atendimento é humano e especializado. Me explicaram cada detalhe da apólice de vida. Recomendo muito a Las Corretora de Seguros."' },
                  { name: 'Arthur Soares', initial: 'A', color: '#FBBC05', text: null },
                ].map((t) => (
                  <div key={t.name} className="bg-white p-6 rounded-2xl shadow-sm border border-surface-container flex flex-col">
                    <div className="flex text-secondary-container mb-4">
                      {[...Array(5)].map((_, i) => (
                        <span key={i} className="material-symbols-outlined text-lg" style={{ fontVariationSettings: '"FILL" 1' }}>star</span>
                      ))}
                    </div>
                    {t.text ? (
                      <p className="text-on-surface-variant italic mb-6 text-sm leading-relaxed flex-1">{t.text}</p>
                    ) : (
                      <p className="text-on-surface-variant/50 italic mb-6 text-sm flex-1">Avaliou com 5 estrelas</p>
                    )}
                    <div className="flex items-center space-x-3 mt-auto">
                      <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm shrink-0" style={{ backgroundColor: t.color }}>
                        {t.initial}
                      </div>
                      <div className="min-w-0">
                        <p className="font-headline font-bold text-primary text-sm truncate">{t.name}</p>
                        <p className="text-xs font-label text-on-surface-variant">Avaliação Google</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Final CTA */}
          <section className="py-24 relative overflow-hidden">
            <div className="absolute inset-0 bg-primary-container">
              <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-secondary-fixed via-transparent to-transparent"></div>
            </div>
            <div className="relative z-10 max-w-4xl mx-auto px-6 text-center text-white">
              <h2 className="text-4xl md:text-5xl font-extrabold font-headline mb-8">Pronto para economizar?</h2>
              <p className="text-xl text-surface-container-low mb-12">Não perca mais tempo. Nossa equipe está pronta para encontrar a melhor proteção pelo menor preço para você agora.</p>
              <a href="https://wa.me/555199545576?text=Ol%C3%A1%21%20Estou%20no%20site%20e%20estou%20pronto%20para%20receber%20minha%20cota%C3%A7%C3%A3o%20gr%C3%A1tis." target="_blank" rel="noopener noreferrer" className="inline-block bg-secondary text-on-secondary px-10 py-5 rounded-xl font-extrabold font-headline text-xl shadow-2xl hover:scale-105 transition-transform active:scale-95">
                RECEBER COTAÇÃO GRÁTIS AGORA
              </a>
            </div>
          </section>
        </main>
      </div>
      <Footer />
    </div>
  );
}
