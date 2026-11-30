import React from 'react';
import { Link } from 'react-router-dom';
import { Clapperboard, CheckCircle2, ArrowRight } from 'lucide-react';
import { useProjects } from '../context/ProjectsContext';

export default function AboutPage() {
  const { siteContent } = useProjects();
  const about = siteContent.about;

  return (
    <div className="pt-28 pb-24 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Page Top Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-xs font-bold text-amber-800 uppercase tracking-widest mb-3">
              <Clapperboard className="w-3.5 h-3.5 text-amber-600" />
              {about.badge}
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-zinc-950 tracking-tight mb-4">
              {about.heading}
            </h1>
            <p className="text-zinc-600 text-sm sm:text-base leading-relaxed">
              {about.subtitle}
            </p>
          </div>

          {/* Main 2-Column Section */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start mb-20">
            {/* Left Column: Portrait & Badge */}
            <div className="lg:col-span-5 relative">
              <div className="sticky top-28 space-y-6">
                <div className="relative">
                  <div className="absolute -inset-3 bg-gradient-to-tr from-sky-400/25 via-amber-300/20 to-indigo-400/20 rounded-3xl blur-xl pointer-events-none" />

                  <div className="relative rounded-3xl overflow-hidden border border-zinc-200/90 bg-gradient-to-b from-zinc-100 to-white shadow-2xl aspect-[3/4] group">
                    <img
                      src={about.portrait}
                      alt={about.portraitAlt || 'Pankaj Regar'}
                      className="w-full h-full object-cover object-[center_12%] group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-white/60 via-transparent to-transparent pointer-events-none" />
                    <div className="absolute inset-0 ring-1 ring-inset ring-black/5 rounded-3xl pointer-events-none" />
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-white border border-zinc-200 shadow-sm text-left">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-amber-500/15 text-amber-800 flex items-center justify-center font-black text-lg">
                      {about.experienceValue}
                    </div>
                    <div>
                      <h4 className="text-zinc-950 font-bold text-sm">{about.experienceTitle}</h4>
                      <p className="text-xs text-zinc-500">{about.experienceSubtitle}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Statement & Bio */}
            <div className="lg:col-span-7 text-left space-y-8">
              <div>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-zinc-950 tracking-tight mb-6">
                  {about.quote}
                </h2>

                <div className="space-y-5 text-zinc-700 text-base leading-relaxed">
                  {(about.bioParagraphs || []).map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>
              </div>

              {/* Core Pillars */}
              <div className="pt-4">
                <h3 className="text-lg font-bold text-zinc-950 mb-4">
                  {about.pillarsHeading}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {(about.pillars || []).map((item, index) => (
                    <div
                      key={index}
                      className="p-5 rounded-2xl bg-zinc-50 border border-zinc-200 hover:border-zinc-300 transition-colors"
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0" />
                        <h4 className="text-sm font-bold text-zinc-950">{item.title}</h4>
                      </div>
                      <p className="text-xs text-zinc-600 leading-relaxed pl-6">
                        {item.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Direct CTAs */}
              <div className="pt-6 border-t border-zinc-200 flex flex-wrap items-center gap-4">
                <Link
                  to="/services"
                  className="px-6 py-3.5 rounded-xl bg-zinc-900 hover:bg-black text-white font-bold text-sm transition-all shadow-md inline-flex items-center gap-2"
                >
                  {about.primaryCta}
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/contact"
                  className="px-6 py-3.5 rounded-xl bg-white hover:bg-zinc-50 border border-zinc-200 text-zinc-900 font-bold text-sm transition-all shadow-subtle"
                >
                  {about.secondaryCta}
                </Link>
              </div>
            </div>
          </div>
      </div>
    </div>
  );
}
