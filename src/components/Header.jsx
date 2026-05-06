import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Seguros', to: '/seguros' },
  { label: 'Quem Somos', to: '/quem-somos' },
  { label: 'Sinistros', to: '/sinistros' },
  { label: 'Contato', to: '/seguros#contato' },
];

export default function Header({ variant = 'light' }) {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (to) => {
    if (to === '/') return location.pathname === '/';
    if (to.includes('#')) return false;
    return location.pathname.startsWith(to);
  };

  const bgClass = variant === 'dark'
    ? 'bg-[#002743]/95 backdrop-blur-xl shadow-lg'
    : 'bg-white/80 backdrop-blur-xl shadow-sm';

  const linkClass = variant === 'dark'
    ? 'text-white/70 hover:text-[#6bfe9c] transition-colors'
    : 'text-slate-600 hover:text-[#006d37] transition-colors';

  const activeLinkClass = variant === 'dark'
    ? 'text-[#6bfe9c] border-b-2 border-[#6bfe9c] pb-1 transition-colors'
    : 'text-[#006d37] border-b-2 border-[#006d37] pb-1 transition-colors';

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 ${bgClass}`}>
      <div className="flex justify-between items-center max-w-7xl mx-auto px-6 py-4">
        <Link to="/" className="flex items-center shrink-0">
          <img
            src="/cropped-logo-las.png"
            alt="Las Corretora de Seguros"
            className="h-16 object-contain rounded-xl shadow-sm hover:scale-105 transition-transform"
          />
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center justify-center space-x-8 flex-1 font-label text-sm uppercase tracking-wider font-bold">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={isActive(link.to) ? activeLinkClass : linkClass}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden md:flex items-center justify-end shrink-0">
          <a
            href="https://wa.me/555199545576?text=Ol%C3%A1%21%20Gostaria%20de%20receber%20uma%20cota%C3%A7%C3%A3o%20de%20seguro."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center bg-[#002743] hover:bg-[#0a3d62] text-white px-6 py-2.5 rounded-xl font-bold font-headline transition-all active:scale-95 duration-150"
          >
            Cote Agora
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden text-on-surface"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Menu"
          aria-expanded={mobileOpen}
        >
          <span className="material-symbols-outlined text-3xl">
            {mobileOpen ? 'close' : 'menu'}
          </span>
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className={`md:hidden px-6 pb-6 space-y-4 ${variant === 'dark' ? 'bg-[#002743]/95' : 'bg-white/95'} backdrop-blur-xl`}>
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setMobileOpen(false)}
              className={`block font-label text-sm uppercase tracking-wider font-bold ${
                isActive(link.to) ? activeLinkClass : linkClass
              }`}
            >
              {link.label}
            </Link>
          ))}
          <a
            href="https://wa.me/555199545576?text=Ol%C3%A1%21%20Gostaria%20de%20receber%20uma%20cota%C3%A7%C3%A3o%20de%20seguro."
            target="_blank"
            rel="noopener noreferrer"
            className="block text-center bg-[#002743] hover:bg-[#0a3d62] text-white px-6 py-2.5 rounded-xl font-bold font-headline transition-all"
          >
            Cote Agora
          </a>
        </div>
      )}
    </nav>
  );
}
