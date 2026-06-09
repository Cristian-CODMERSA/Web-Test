import { motion } from "framer-motion";
import { SiteLayout } from "@/components/SiteLayout";

export type LegalSection = { t: string; p: (string | string[])[] };

export function LegalPage({
  eyebrow,
  title,
  intro,
  sections,
  updated,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  sections: LegalSection[];
  updated: string;
}) {
  return (
    <SiteLayout>
      <section className="relative bg-gradient-hero text-white overflow-hidden">
        <div className="absolute -top-32 -right-32 size-[400px] rounded-full bg-primary-glow/30 blur-3xl" />
        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-glow">{eyebrow}</span>
          <h1 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-balance">{title}</h1>
          <p className="mt-5 text-base sm:text-lg text-white/80 max-w-3xl leading-relaxed">{intro}</p>
          <p className="mt-4 text-xs text-white/60">Última actualización: {updated}</p>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-10">
          {sections.map((s, i) => (
            <motion.div
              key={s.t}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: i * 0.04 }}
              className="rounded-2xl border border-border bg-card p-6 sm:p-8"
            >
              <h2 className="text-xl sm:text-2xl font-bold text-foreground">{i + 1}. {s.t}</h2>
              <div className="mt-4 space-y-3 text-sm sm:text-[15px] text-muted-foreground leading-relaxed">
                {s.p.map((para, k) =>
                  Array.isArray(para) ? (
                    <ul key={k} className="list-disc pl-5 space-y-1.5">
                      {para.map((li) => <li key={li}>{li}</li>)}
                    </ul>
                  ) : (
                    <p key={k}>{para}</p>
                  )
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
