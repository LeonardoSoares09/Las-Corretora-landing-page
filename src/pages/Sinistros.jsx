import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function Sinistros() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header variant="dark" />
      <div className="flex-1">
        <main className="pt-20">
          {/* Hero Section */}
          <section className="relative overflow-hidden bg-primary px-6 pt-16 pb-24 text-white">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary-container rounded-full blur-[100px] -mr-32 -mt-32 opacity-50"></div>
            <div className="relative z-10 max-w-lg">
              <h1 className="font-headline text-4xl font-extrabold tracking-tight mb-6 leading-tight">
                Estamos aqui por você
              </h1>
              <p className="text-on-primary-container text-lg leading-relaxed font-body max-w-md">
                Aconteceu um imprevisto? Nossa equipe dedicada de sinistros assumirá o controle para que você foque no que importa.
              </p>
            </div>
            <div className="mt-12 relative h-48 rounded-xl overflow-hidden shadow-2xl">
              <img alt="Architectural background" className="w-full h-full object-cover grayscale opacity-60 mix-blend-luminosity"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDhQgnd4zoAljzRrmdi66QqHcWrPZIYoboo7ZRlYSlQR5So_2PG5hBNUipfXNzRZqS6LT_vTnYtP8f6z9vNguK5ZOsA_c9sDso4rm04bLoTnILTgHl2fShn_Y6PsCQsz-aV39tDxwHCB_1ZTbakk7p12M4cpX8YSzo7I0nOw0EGVoFquggzveCOxmTp7bYPOs4rINivZpLyO1A0jfPo_7DNTVF6MYLrIf7CVR2AuSQnUnkEGCbVDqwKjlS3ZqYzuiRlYNl5Ci2VNXLH" />
              <div className="absolute inset-0 bg-gradient-to-t from-primary via-transparent to-transparent"></div>
            </div>
          </section>

          {/* Action Cards */}
          <section className="max-w-4xl mx-auto px-6 -mt-12 relative z-20 space-y-4">
            {[
              { icon: 'directions_car', title: 'Acidente de Trânsito', subtitle: 'Auto', msg: 'Ol%C3%A1%21%20Preciso%20reportar%20um%20sinistro%20de%20Autom%C3%B3vel.' },
              { icon: 'domain', title: 'Sinistro Residencial/Empresarial', subtitle: 'Imóvel', msg: 'Ol%C3%A1%21%20Preciso%20reportar%20um%20sinistro%20Residencial%2FEmpresarial.' },
              { icon: 'clinical_notes', title: 'Outros Sinistros', subtitle: 'Morte, Viagem, etc.', msg: 'Ol%C3%A1%21%20Preciso%20reportar%20um%20sinistro.' },
            ].map((card) => (
              <a key={card.title} href={`https://wa.me/555199545576?text=${card.msg}`} target="_blank" rel="noopener noreferrer"
                className="flex items-center justify-between bg-surface-container-high p-6 rounded-xl group active:scale-95 hover:brightness-105 transition-all shadow-sm hover:shadow-md cursor-pointer">
                <div className="flex items-center gap-5">
                  <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center text-primary shadow-sm">
                    <span className="material-symbols-outlined text-3xl">{card.icon}</span>
                  </div>
                  <div>
                    <h3 className="font-headline font-bold text-primary">{card.title}</h3>
                    <p className="text-on-surface-variant text-xs font-label uppercase tracking-wider mt-1">{card.subtitle}</p>
                  </div>
                </div>
                <span className="material-symbols-outlined text-outline">chevron_right</span>
              </a>
            ))}
          </section>

          {/* Process Section */}
          <section className="py-20 bg-surface">
            <div className="max-w-4xl mx-auto px-6">
              <h2 className="font-headline text-2xl font-extrabold text-primary mb-12">Como funciona nosso amparo</h2>
              <div className="space-y-12 relative">
                <div className="absolute left-4 top-4 bottom-4 w-px bg-outline-variant/30"></div>
                {[
                  { num: '1', title: 'Aviso', desc: 'Informe online ou por telefone. Um processo ágil começa com a clareza das informações.' },
                  { num: '2', title: 'Acolhimento', desc: 'Gestão de documentos por nosso time de especialistas. Analisamos cada detalhe com precisão técnica.' },
                  { num: '3', title: 'Acompanhamento', desc: 'Atualizações em tempo real até a indenização. Segurança e transparência em cada etapa do caminho.' },
                ].map((step) => (
                  <div key={step.num} className="relative pl-12">
                    <div className="absolute left-0 top-0 w-8 h-8 rounded-full bg-secondary-container flex items-center justify-center z-10">
                      <span className="text-on-secondary-container font-bold text-sm font-label">{step.num}</span>
                    </div>
                    <h4 className="font-headline font-bold text-primary text-lg mb-2">{step.title}</h4>
                    <p className="text-on-surface-variant leading-relaxed">{step.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Emergency Banner */}
          <section className="px-6 pb-12">
            <div className="bg-secondary-container rounded-2xl p-8 flex flex-col items-center text-center shadow-lg shadow-secondary-container/20">
              <span className="material-symbols-outlined text-primary text-4xl mb-4">support_agent</span>
              <h3 className="font-headline font-extrabold text-primary text-xl mb-2">Precisa de guincho agora?</h3>
              <p className="text-on-secondary-container font-medium mb-6">Assistência 24h imediata para sua segurança.</p>
              <a className="bg-primary text-white w-full py-4 rounded-xl font-bold font-label flex items-center justify-center gap-3 active:scale-95 transition-transform"
                target="_blank" rel="noopener noreferrer"
                href="https://wa.me/555199545576?text=Ol%C3%A1%21%20Preciso%20de%20assist%C3%AAncia%2024h%20agora%20mesmo.">
                <span className="material-symbols-outlined text-xl">call</span>
                Acionar Assistência 24h
              </a>
            </div>
          </section>
        </main>
      </div>
      <Footer />
    </div>
  );
}
