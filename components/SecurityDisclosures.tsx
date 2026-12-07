import React from 'react';
import { PROFILE } from '../constants';

const SecurityDisclosures: React.FC = () => (
  <section id="security" aria-labelledby="security-title" className="scroll-mt-28 mb-12">
    <div className="flex flex-wrap items-end justify-between gap-3 mb-5">
      <div>
        <p className="text-xs uppercase tracking-[0.18em] font-bold text-violet-700 dark:text-violet-300 mb-2">Security research</p>
        <h2 id="security-title" className="text-2xl font-display font-bold">Security disclosures</h2>
        <p className="text-sm text-slate-600 dark:text-slate-300 mt-2">CVE records credit <strong>Huaike</strong> as the reporter · CNA: VulDB</p>
      </div>
      <span className="rounded-full border border-violet-200 dark:border-violet-800 bg-white/80 dark:bg-slate-900/80 px-3 py-1.5 text-xs font-bold">{PROFILE.securityDisclosures.length} published CVEs</span>
    </div>
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {PROFILE.securityDisclosures.map(disclosure => (
        <article key={disclosure.id} className="rounded-3xl border border-stone-200 dark:border-slate-700 bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm p-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <span className="text-xs uppercase tracking-wider font-bold text-slate-500 dark:text-slate-400">{disclosure.product}</span>
            <span className="text-xs text-slate-500 dark:text-slate-400">Published {disclosure.published}</span>
          </div>
          <h3 className="text-xl font-display font-bold"><a href={disclosure.recordUrl} target="_blank" rel="noopener noreferrer" className="hover:text-violet-700 dark:hover:text-violet-300 underline-offset-4 hover:underline">{disclosure.id} ↗</a></h3>
          <p className="font-semibold mt-3 text-sm">{disclosure.title}</p>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{disclosure.summary}</p>
          <div className="flex flex-wrap gap-2 mt-5">
            <span className={`rounded-xl px-3 py-2 text-xs font-bold ${disclosure.cvss31.severity === 'High' ? 'bg-amber-50 text-amber-900 dark:bg-amber-950 dark:text-amber-200' : 'bg-violet-50 text-violet-800 dark:bg-violet-950 dark:text-violet-200'}`}>CVSS 3.1 · {disclosure.cvss31.score.toFixed(1)} {disclosure.cvss31.severity}</span>
            <span className="rounded-xl px-3 py-2 text-xs font-bold bg-stone-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200">CVSS 4.0 · {disclosure.cvss40.score.toFixed(1)} {disclosure.cvss40.severity}</span>
          </div>
          <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">{disclosure.weaknesses.join(' · ')} · CNA ratings checked {disclosure.checked}</p>
          {disclosure.fixedVersion && <p className="mt-3 text-sm font-semibold text-emerald-800 dark:text-emerald-300">Fixed in {disclosure.fixedVersion} · per CNA record</p>}
          <div className="flex flex-wrap gap-x-5 gap-y-2 mt-5 text-sm font-bold">
            <a href={disclosure.sourceUrl} target="_blank" rel="noopener noreferrer" className="text-violet-700 dark:text-violet-300 underline underline-offset-4">CVE source record ↗</a>
            <a href={disclosure.reportUrl} target="_blank" rel="noopener noreferrer" className="text-slate-700 dark:text-slate-200 underline underline-offset-4">Disclosure report ↗</a>
          </div>
        </article>
      ))}
    </div>
  </section>
);

export default SecurityDisclosures;
