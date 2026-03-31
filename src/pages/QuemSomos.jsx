import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function QuemSomos() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header variant="dark" />
      <div className="flex-1">
        <main className="pt-20">
          {/* Hero Section */}
          <section className="relative min-h-[530px] md:min-h-[707px] flex items-center overflow-hidden">
            <div className="absolute inset-0 z-0">
              <img alt="Escritório corporativo moderno" className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBp7BtZnVV1SRklp0la1JZC7AY71CEANA4dICFBCXBxMkpib0GTriYf-cT9Q-clmNGx5KFRW-i4KtO524WPoE0sqTM7xNIv6HDqwUeeSgdcn3wEcbYXFAt07PEqu-xobdAJabB78iWJUoOumJaHh1rGemve8IKLUNYJhsgw3hOPBd4strNmq3wAFA-2Mvkr_vN8Xvdqh7qozNbFyAYjFC7Q6bNjdp9LG6C6Bcc05wb2gtucvWoZisMqELWmo6kHS-Gz6lb6KQaUDQqo" />
              <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-primary/40"></div>
            </div>
            <div className="container mx-auto px-8 relative z-10">
              <div className="max-w-3xl">
                <span className="inline-block py-1 px-3 bg-secondary-container text-on-secondary-container rounded-sm text-xs font-bold uppercase tracking-widest font-label mb-6">Excelência &amp; Proteção</span>
                <h1 className="text-5xl md:text-7xl text-white font-extrabold tracking-tight leading-tight mb-8">
                  Sobre a Las Seguros
                </h1>
                <p className="text-lg md:text-xl text-slate-200 leading-relaxed max-w-2xl font-body">
                  Uma trajetória pautada pela segurança, inovação e o compromisso inegociável com a tranquilidade dos nossos segurados.
                </p>
              </div>
            </div>
          </section>

          {/* Introduction Section */}
          <section className="py-24 bg-surface">
            <div className="container mx-auto px-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <div className="relative group">
                  <div className="absolute -top-6 -left-6 w-32 h-32 bg-secondary-container opacity-20 rounded-full blur-3xl"></div>
                  <img alt="Equipe Integrada e Atendimento"
                    className="rounded-xl shadow-2xl relative z-10 w-full h-[500px] object-cover"
                    src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2000&auto=format&fit=crop" />
                  <div className="absolute -bottom-8 -right-8 bg-primary p-8 rounded-xl text-white hidden md:block z-20">
                    <span className="block text-4xl font-bold mb-1">20+</span>
                    <span className="text-sm font-label opacity-80 uppercase tracking-widest">Anos de Experiência</span>
                  </div>
                </div>
                <div>
                  <h2 className="text-3xl md:text-4xl text-primary font-bold tracking-tight mb-8 leading-snug">
                    Atuamos em todo o Brasil em parceria com as maiores seguradoras.
                  </h2>
                  <p className="text-on-surface-variant text-lg leading-relaxed mb-8">
                    Na Las Corretora de Seguros, acreditamos que a proteção patrimonial e pessoal não deve ser apenas um contrato, mas uma relação de confiança contínua. Nosso foco é unir o melhor preço à confiabilidade absoluta.
                  </p>
                  <div className="space-y-6">
                    {[
                      { icon: 'handshake', title: 'Parcerias Estratégicas', desc: 'Conectamos você às seguradoras mais sólidas do mercado global e nacional.' },
                      { icon: 'trending_up', title: 'Foco em Resultados', desc: 'Otimização de custos sem comprometer as coberturas essenciais para sua vida ou negócio.' },
                    ].map((item) => (
                      <div key={item.title} className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center flex-shrink-0">
                          <span className="material-symbols-outlined text-on-secondary-container">{item.icon}</span>
                        </div>
                        <div>
                          <h4 className="font-bold text-primary mb-1">{item.title}</h4>
                          <p className="text-sm text-on-surface-variant">{item.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Structure & Team */}
          <section className="py-24 bg-surface-container-low">
            <div className="container mx-auto px-8">
              <div className="mb-16 text-center">
                <h2 className="text-4xl text-primary font-bold tracking-tight mb-4">Estrutura completa para garantir suporte total</h2>
                <p className="text-on-surface-variant max-w-2xl mx-auto">Departamentos especializados trabalhando de forma integrada para uma experiência sem fricções.</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                  { icon: 'support_agent', title: 'Comercial e Atendimento', desc: 'Nossa porta de entrada. Consultores técnicos focados em entender suas necessidades e desenhar a apólice perfeita, do automóvel à grandes riscos industriais.', dark: false },
                  { icon: 'emergency_home', title: 'Sinistro e Apoio', desc: 'Onde nossa promessa se cumpre. Equipe dedicada para acompanhar cada etapa do seu sinistro, garantindo agilidade e o cumprimento rigoroso dos seus direitos.', dark: true },
                  { icon: 'account_balance', title: 'Faturamento e Administrativo', desc: 'Precisão e controle. Gestão eficiente de parcelas, renovações e trâmites burocráticos para que você nunca perca um dia de proteção.', dark: false },
                ].map((card) => (
                  <div key={card.title} className={`${card.dark ? 'bg-primary text-white' : 'bg-surface-container-highest'} p-10 rounded-xl transition-all hover:scale-[1.02] duration-300`}>
                    <div className="mb-8">
                      <span className={`material-symbols-outlined text-4xl ${card.dark ? 'text-secondary-fixed' : 'text-primary'}`}>{card.icon}</span>
                    </div>
                    <h3 className={`text-2xl font-bold mb-4 ${card.dark ? '' : 'text-primary'}`}>{card.title}</h3>
                    <p className={`leading-relaxed ${card.dark ? 'text-slate-300' : 'text-on-surface-variant'}`}>{card.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Differentials */}
          <section className="py-24 bg-surface">
            <div className="container mx-auto px-8">
              <div className="flex flex-wrap justify-center gap-12 md:gap-24">
                {[
                  { icon: 'public', title: 'Atendimento em todo o Brasil', desc: 'Presença nacional com suporte local onde quer que você esteja.' },
                  { icon: 'verified', title: 'Parceria com melhores seguradoras', desc: 'Apenas players de primeira linha com rating A global.' },
                  { icon: 'groups', title: 'Equipe especializada', desc: 'Técnicos certificados pela SUSEP em todas as áreas de atuação.' },
                ].map((item) => (
                  <div key={item.title} className="flex flex-col items-center text-center max-w-[250px]">
                    <div className="mb-6 p-4 bg-surface-container rounded-full">
                      <span className="material-symbols-outlined text-3xl text-primary">{item.icon}</span>
                    </div>
                    <h4 className="font-bold text-lg text-primary mb-2">{item.title}</h4>
                    <p className="text-sm text-on-surface-variant">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* CTA Section */}
          <section className="py-20">
            <div className="container mx-auto px-8">
              <div className="bg-primary-container rounded-xl overflow-hidden relative p-12 md:p-20 text-center">
                <div className="absolute top-0 right-0 w-64 h-64 bg-secondary opacity-10 rounded-full -mr-32 -mt-32 blur-3xl"></div>
                <div className="relative z-10">
                  <h2 className="text-3xl md:text-5xl text-white font-bold mb-8">Pronto para garantir sua tranquilidade?</h2>
                  <div className="flex flex-col md:flex-row items-center justify-center gap-6">
                    <a href="https://wa.me/555199545576?text=Ol%C3%A1%21%20Gostaria%20de%20solicitar%20uma%20cota%C3%A7%C3%A3o." target="_blank" rel="noopener noreferrer"
                      className="inline-block bg-secondary-container text-on-secondary-container px-10 py-4 rounded-xl font-bold text-lg hover:bg-secondary-fixed transition-colors">
                      Solicitar Cotação
                    </a>
                    <a href="https://wa.me/555199545576?text=Ol%C3%A1%21%20Gostaria%20de%20falar%20com%20um%20consultor%20agora." target="_blank" rel="noopener noreferrer"
                      className="inline-block border border-white/20 text-white px-10 py-4 rounded-xl font-bold text-lg hover:bg-white/10 transition-colors">
                      Falar com Consultor
                    </a>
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
