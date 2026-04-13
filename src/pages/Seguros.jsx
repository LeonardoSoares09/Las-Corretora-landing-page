import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function Seguros() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header variant="dark" />
      <div className="flex-1">
        <main>
          {/* Hero Section */}
          <section className="relative pt-40 pb-24 bg-primary-container overflow-hidden">
            <div className="absolute inset-0 opacity-20">
              <img className="w-full h-full object-cover"
                alt="Modern corporate skyscraper architecture"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAWQPPEiQMwjxDYv81oMjv1ucE72kyYqAKCIDtBtGUt2fbD2EMkhbGW2-aKZcrt3Y1jqv-0ftAgsmR7dJk1hoT__FaVmOJzGu42bv8rJll5QnyFht19g16eoyTuo-cElOzMynjl_OzxjYxHItX0RTzYJJs7JvVHaObQvrkBSuD6FHssscvn-ehLCWFBAWM-GU_s8Uf5N6CGUX305c5ZVVCgsTcqxT_ows_ifdNVOP-fYa0h2c5FCqf6KaSxytZOvTZ_pOTkkY7Guyhx" />
              <div className="absolute inset-0 bg-gradient-to-b from-primary-container via-transparent to-primary-container"></div>
            </div>
            <div className="relative max-w-7xl mx-auto px-8">
              <div className="max-w-3xl">
                <h1 className="text-5xl md:text-7xl font-headline font-extrabold text-white tracking-tighter mb-6 leading-tight">
                  Nossas Soluções
                </h1>
                <p className="text-xl text-on-primary-container font-body leading-relaxed max-w-xl">
                  Proteção sob medida para você e sua empresa. Arquitetamos segurança com inteligência e autoridade técnica.
                </p>
              </div>
            </div>
          </section>

          {/* Specialized Section (ANTT) */}
          <section className="py-24 bg-surface-container-low">
            <div className="max-w-7xl mx-auto px-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                <div className="lg:col-span-5 relative">
                  <div className="aspect-square rounded-full overflow-hidden border-[16px] border-surface-container-highest shadow-2xl">
                    <img className="w-full h-full object-cover"
                      alt="Heavy duty logistics truck driving on a modern highway"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuDQLz1aXZGHITqaYMsO6c1fIyNyLzDpG9lWTKvmRDeF7df9GWBBoYnyqiitQQWqOFiqT2SKBN7Yz47BNFW0sb66423ZrgaGCKKWbO851GFKyX0JAwbb46hcDThM8UWi0aKIlSRv4bM4C4lIbqoEQAkWgImEo31-7ntOgeBqtMc609XRZbTWguExldOY0fTQH21Nj5QBDmUmDkT7kOqiW8o_4AwKEUXer3iTKQ2i2fL4J5WLaVmDvKN4D1MXJGavnlHgQSfa6wIjtwE9" />
                  </div>
                  <div className="absolute -bottom-6 -right-6 bg-secondary-container p-6 rounded-xl shadow-xl flex items-center justify-center">
                    <span className="material-symbols-outlined text-on-secondary-container text-4xl" style={{ fontVariationSettings: '"FILL" 1' }}>verified_user</span>
                  </div>
                </div>
                <div className="lg:col-span-7">
                  <div className="bg-surface-container-high p-12 rounded-xl relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-8 opacity-5 transform translate-x-4 -translate-y-4 group-hover:translate-x-2 transition-transform duration-700">
                      <span className="material-symbols-outlined text-9xl">local_shipping</span>
                    </div>
                    <h2 className="text-xs font-label font-bold text-secondary uppercase tracking-[0.2em] mb-4">Especialidade Logística</h2>
                    <h3 className="text-3xl md:text-4xl font-headline font-bold text-primary mb-6 leading-tight">Seguros Obrigatórios ANTT</h3>
                    <p className="text-lg text-on-surface-variant font-body leading-relaxed mb-8">
                      Garantimos a regularidade da sua transportadora com os seguros obrigatórios (RCTR-C, RC DC e RC V) com total agilidade e conformidade jurídica.
                    </p>
                    <div className="flex flex-wrap gap-4">
                      {['RCTR-C', 'RC DC', 'RC V'].map((tag) => (
                        <div key={tag} className="bg-surface-container-lowest px-4 py-2 rounded-lg flex items-center gap-2">
                          <span className="material-symbols-outlined text-secondary text-sm">check_circle</span>
                          <span className="text-sm font-label text-on-surface font-semibold">{tag}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Services List */}
          <section className="py-32 bg-background">
            <div className="max-w-7xl mx-auto px-8">
              <div className="mb-20 text-center">
                <h2 className="text-4xl font-headline font-bold text-primary tracking-tight mb-4">Portfólio de Proteção</h2>
                <div className="h-1.5 w-24 bg-secondary-container mx-auto rounded-full"></div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {[
                  { icon: 'directions_car', title: 'Seguro Auto', desc: 'Proteção completa para seu veículo contra colisões, roubo e danos a terceiros.' },
                  { icon: 'favorite', title: 'Seguro de Vida', desc: 'Tranquilidade para você e segurança financeira para quem você mais ama.' },
                  { icon: 'home', title: 'Seguro Residencial', desc: 'Seu patrimônio protegido contra incêndios, roubos e assistências 24h.' },
                  { icon: 'inventory_2', title: 'Transportes', desc: 'Cargas seguras em todos os modais: Aéreo, Marítimo e Terrestre.' },
                  { icon: 'flight', title: 'Seguro Aeronáutico', desc: 'Cobertura especializada para aeronaves e responsabilidade civil aeronáutica.' },
                  { icon: 'directions_boat', title: 'Cascos Marítimos', desc: 'Proteção para embarcações de lazer ou comerciais e equipamentos marítimos.' },
                  { icon: 'architecture', title: 'Riscos de Engenharia', desc: 'Segurança técnica para obras civis, instalações e montagens industriais.' },
                  { icon: 'monitoring', title: 'Lucros Cessantes', desc: 'Garantia de continuidade do seu negócio em caso de interrupção de atividades.' },
                ].map((card) => (
                  <div key={card.title} className="group bg-surface-container-low p-8 rounded-xl hover:bg-surface-container-high transition-all duration-300">
                    <div className="w-12 h-12 rounded-lg bg-surface-container-highest flex items-center justify-center mb-6 group-hover:bg-secondary-container transition-colors">
                      <span className="material-symbols-outlined text-primary group-hover:text-on-secondary-container transition-colors">{card.icon}</span>
                    </div>
                    <h4 className="text-xl font-headline font-bold text-primary mb-3">{card.title}</h4>
                    <p className="text-sm text-on-surface-variant font-body leading-relaxed">{card.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Consorcio PortoBank Promo */}
          <section className="pb-32 max-w-7xl mx-auto px-6">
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
                  na taxa administrativa!!!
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

          {/* Contact and Location Section */}
          <section id="contato" className="py-32 bg-surface-container-lowest">
            <div className="max-w-7xl mx-auto px-8">
              <div className="flex flex-col lg:flex-row gap-20">
                <div className="lg:w-1/2">
                  <h2 className="text-4xl md:text-5xl font-headline font-bold text-primary tracking-tight mb-8">Ficou com alguma dúvida? Fale conosco.</h2>
                  <div className="space-y-8">
                    <div className="flex gap-5">
                      <div className="w-12 h-12 rounded-xl bg-surface-container-high flex items-center justify-center shrink-0">
                        <span className="material-symbols-outlined text-secondary text-2xl">call</span>
                      </div>
                      <div className="pt-1 space-y-1">
                        <p className="font-label font-bold text-on-surface text-lg">(51) 99199-8131</p>
                        <p className="font-label font-bold text-on-surface text-lg">(51) 99954-5576</p>
                      </div>
                    </div>
                    <div className="flex gap-5">
                      <div className="w-12 h-12 rounded-xl bg-surface-container-high flex items-center justify-center shrink-0">
                        <span className="material-symbols-outlined text-secondary text-2xl">mail</span>
                      </div>
                      <div className="pt-1 space-y-1">
                        <p className="font-body text-on-surface-variant">comercial@lasseguros.com.br</p>
                        <p className="font-body text-on-surface-variant">administrativo2@lasseguros.com.br</p>
                      </div>
                    </div>
                    <div className="flex gap-5">
                      <div className="w-12 h-12 rounded-xl bg-surface-container-high flex items-center justify-center shrink-0">
                        <span className="material-symbols-outlined text-secondary text-2xl">location_on</span>
                      </div>
                      <div className="pt-1">
                        <p className="font-body text-on-surface-variant text-base">Rua Almirante Mariath, 10</p>
                        <p className="font-label text-xs uppercase tracking-widest text-outline mt-1.5">Porto Alegre, RS</p>
                      </div>
                    </div>
                  </div>
                  <div className="mt-12 bg-primary p-12 rounded-xl text-white">
                    <h4 className="text-xl font-headline font-bold mb-4">Atendimento Premium</h4>
                    <p className="text-on-primary-container font-body leading-relaxed mb-6">Nossa equipe técnica está pronta para analisar seu perfil de risco e propor a melhor estratégia de proteção.</p>
                    <a href="https://wa.me/555199545576?text=Ol%C3%A1%21%20Fiquei%20com%20uma%20d%C3%BAvida%20e%20quero%20enviar%20uma%20mensagem." target="_blank" rel="noopener noreferrer"
                      className="inline-flex items-center justify-center bg-secondary-container text-on-secondary-container px-8 py-4 rounded-xl font-bold font-headline tracking-tight uppercase text-sm w-full md:w-auto">
                      Enviar Mensagem
                    </a>
                  </div>
                </div>
                <div className="lg:w-1/2">
                  <div className="h-full min-h-[500px] w-full bg-surface-container rounded-xl overflow-hidden shadow-inner">
                    <iframe 
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3452.3486187762694!2d-51.2514194!3d-30.1414444!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x951983494b00afb5%3A0xf0ce62f8af80f906!2sLAS%20Corretora%20de%20Seguros!5e0!3m2!1spt-BR!2sbr!4v1711942000000!5m2!1spt-BR!2sbr" 
                      width="100%" 
                      height="100%" 
                      style={{ border: 0, minHeight: '500px' }} 
                      allowFullScreen="" 
                      loading="lazy" 
                      referrerPolicy="no-referrer-when-downgrade">
                    </iframe>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>
      <Footer />
    </div>
  );
}
