import { ArrowRight } from 'lucide-react';
import { pricing } from '@/data/pricing';
import BookLiveBuildLink from '@/components/BookLiveBuildLink';
import { AUDIT_CTA_LABEL, AUDIT_PATH, LIVE_BUILD_CTA_LABEL } from '@/data/site';

const SEVEN_DAY_STEPS = [
  'Install and validate the correct structured data across your site (schema markup, JSON-LD).',
  'Fix entity consistency — your name, address, and phone across Google, directories, and your site.',
  'Clean up your AI crawl configuration (robots.txt, llms.txt, IndexNow) so AI can read what it needs to.',
  'Audit and resolve any duplicate content or broken markup hurting your trust score.',
  'Document everything we changed, in plain language, in a written report and a video walkthrough.',
];

export default function PlaybookCloser() {
  return (
    <section
      className="no-print pt-12 sm:pt-16"
      data-testid="playbook-closer"
    >
      <div className="bg-gradient-to-br from-blue-50 to-white dark:from-slate-800 dark:to-slate-900 border border-blue-100 dark:border-slate-700 rounded-2xl p-6 sm:p-10">
        <div className="text-xs font-semibold tracking-[0.2em] uppercase text-[#0F5FDB] mb-3">
          Found gaps you don’t want to fix yourself?
        </div>
        <h2
          className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100 mb-5"
          style={{ fontFamily: "'Montserrat', sans-serif", letterSpacing: '-0.02em' }}
        >
          That is the visibility work in{' '}
          <span style={{ color: '#0F5FDB' }}>{pricing.monitoring.name}</span>.
        </h2>

        <p className="text-base sm:text-lg text-slate-700 dark:text-slate-200 leading-relaxed mb-3">
          Most of the items in this playbook are technical. Schema markup,
          crawl configuration, entity consistency across platforms. It’s the
          kind of work that takes a developer a week to figure out from scratch
          — and that’s if they’ve done it before, which most haven’t, because
          this is a new kind of work.
        </p>
        <p className="text-base sm:text-lg text-slate-700 dark:text-slate-200 leading-relaxed mb-8">
          You have better things to do with your week.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
          <div>
            <h3
              className="text-base font-bold text-slate-900 dark:text-slate-100 mb-2"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              What it is
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              A one-time, done-for-you implementation. We go through your site,
              fix the exact gaps this playbook identified, and hand you back a
              website AI systems can actually read and recommend.
            </p>
          </div>
          <div>
            <h3
              className="text-base font-bold text-slate-900 dark:text-slate-100 mb-2"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              What it costs
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {pricing.monitoring.priceLabel} {pricing.monitoring.cadenceLabel}. It covers visibility tuning, monthly re-tests, and a plain report. Multi-location work is scoped separately.
            </p>
          </div>
        </div>

        <h3
          className="text-base font-bold text-slate-900 dark:text-slate-100 mb-4"
          style={{ fontFamily: "'Montserrat', sans-serif" }}
        >
          What the visibility work covers
        </h3>
        <ol className="space-y-3 mb-10">
          {SEVEN_DAY_STEPS.map((step, i) => (
            <li
              key={i}
              className="flex gap-3 text-sm sm:text-base text-slate-700 dark:text-slate-200 leading-relaxed"
            >
              <span
                className="shrink-0 inline-flex items-center justify-center w-7 h-7 rounded-md bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-bold text-[#0F5FDB] tabular-nums"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                {String(i + 1).padStart(2, '0')}
              </span>
              <span>{step}</span>
            </li>
          ))}
        </ol>

        <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center gap-5">
          <div className="flex-1">
            <div className="text-xs font-semibold tracking-[0.2em] uppercase text-slate-400 mb-1">
              Free. 30 minutes. You keep what we build.
            </div>
            <div
              className="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100 mb-1"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              Start with one task, or see what assistants find.
            </div>
            <div className="text-sm text-slate-600 dark:text-slate-300">
              A live build is one task, built with you. The audit shows where an assistant gets stuck.
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <BookLiveBuildLink
              className="shrink-0 inline-flex items-center justify-center gap-2 text-white font-semibold px-5 py-3.5 rounded-xl text-sm sm:text-base transition hover:opacity-90 whitespace-nowrap"
              style={{ backgroundColor: '#0F5FDB' }}
              testId="playbook-closer-cta"
            >
              {LIVE_BUILD_CTA_LABEL}
              <ArrowRight className="h-4 w-4" />
            </BookLiveBuildLink>
            <a
              href={AUDIT_PATH}
              className="shrink-0 inline-flex items-center justify-center font-semibold px-5 py-3 rounded-xl text-sm border border-slate-200"
            >
              {AUDIT_CTA_LABEL}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
