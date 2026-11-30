import React from 'react';
import { Link } from 'react-router-dom';
import { Film, ArrowUp } from 'lucide-react';
import { useProjects } from '../context/ProjectsContext';

export default function Footer() {
  const { siteContent } = useProjects();
  const brand = siteContent.brand;
  const nav = brand.navLabels || {};
  const socials = brand.socials || [];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-zinc-200 bg-white py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-10">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-600 shadow-subtle">
              <Film className="w-5 h-5" />
            </div>
            <div>
              <span className="text-base font-bold text-zinc-950 tracking-tight block">
                {brand.name}
              </span>
              <a
                href={`mailto:${brand.footerEmail}`}
                className="text-xs text-zinc-500 hover:text-amber-700 font-mono transition-colors block"
              >
                {brand.footerEmail}
              </a>
              <a
                href={brand.footerInstagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-zinc-400 hover:text-pink-600 font-mono transition-colors block"
              >
                {brand.footerInstagramHandle}
              </a>
            </div>
          </div>

          {/* Multi-page Nav Links (NO Admin Link) */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-zinc-600 font-medium">
            <Link to="/" className="hover:text-zinc-950 transition-colors">{nav.home || 'Home'}</Link>
            <Link to="/works" className="hover:text-zinc-950 transition-colors">{nav.works || 'Works'}</Link>
            <Link to="/about" className="hover:text-zinc-950 transition-colors">{nav.about || 'About'}</Link>
            <Link to="/services" className="hover:text-zinc-950 transition-colors">{nav.services || 'Services'}</Link>
            <Link to="/experience" className="hover:text-zinc-950 transition-colors">{nav.experience || 'Experience'}</Link>
            <Link to="/contact" className="hover:text-zinc-950 transition-colors">{nav.contact || 'Contact'}</Link>
          </div>

          {/* Back to top */}
          <button
            onClick={scrollToTop}
            className="px-3.5 py-2 rounded-xl bg-zinc-100 border border-zinc-200 text-zinc-800 hover:text-zinc-950 hover:bg-zinc-200 transition-all flex items-center gap-2 text-xs font-semibold shadow-subtle"
            aria-label="Back to Top"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5 text-amber-600" />
          </button>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-zinc-100 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <p>© {new Date().getFullYear()} {brand.copyrightName}. All rights reserved.</p>

          <div className="flex items-center gap-5 font-medium">
            {socials.map((s, idx) => (
              <a
                key={`${s.name}-${idx}`}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="hover:text-zinc-950 transition-colors"
              >
                {s.name}
              </a>
            ))}
          </div>

          <p className="flex items-center gap-1">
            {brand.footerTagline}
          </p>
        </div>
      </div>
    </footer>
  );
}
