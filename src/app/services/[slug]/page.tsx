import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { readDb } from "@/lib/db";
import { SiteShell } from "@/components/SiteShell";
import { PageHeader } from "@/components/PageHeader";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const db = readDb();
  const service = db.services.find((s) => s.slug === slug);
  if (!service) return { title: "Service Not Found" };
  return {
    title: service.title,
    description: service.shortDescription,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const db = readDb();
  const service = db.services.find((s) => s.slug === slug);
  if (!service) notFound();

  const related = db.services
    .filter((s) => s.active && s.slug !== service.slug)
    .slice(0, 3);

  return (
    <SiteShell content={db.siteContent} transparentHero>
      <PageHeader
        eyebrow="Bricklaying & Masonry Service"
        title={service.title}
        description={service.shortDescription}
        image={service.imageUrl}
      />

      <section className="py-20 bg-[#F3F1EC]">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-8">
            <div className="aspect-[16/10] w-full rounded-2xl overflow-hidden border border-[#D4CFC5] bg-[#141517]">
              <img
                src={service.imageUrl}
                alt={service.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="space-y-4">
              <h2 className="font-display text-3xl font-medium text-[#141517]">
                Scope &amp; Craftsmanship
              </h2>
              <p className="text-base text-[#4B4843] leading-relaxed">
                {service.description}
              </p>
              {service.note && (
                <div className="rounded-xl bg-[#E5E0D7] border border-[#D4CFC5] px-5 py-4 text-xs text-[#3C3A36]">
                  <strong className="font-semibold text-[#141517]">Please note: </strong>
                  {service.note}
                </div>
              )}
            </div>

            <div className="space-y-4">
              <h3 className="font-display text-xl font-semibold text-[#141517]">
                Typical Inclusions
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {service.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 rounded-xl bg-white border border-[#D4CFC5] p-4 text-sm text-[#141517]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#D89A3C] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#141517] hover:text-[#8F5E3F]"
            >
              <ArrowLeft className="w-4 h-4" /> Back to All Services
            </Link>
          </div>

          <aside className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl bg-[#141517] text-white p-8 space-y-5">
              <p className="text-[10.5px] uppercase tracking-[0.22em] text-[#D89A3C] font-semibold">
                Enquire Now
              </p>
              <h3 className="font-display text-2xl font-medium">
                Planning {service.title}?
              </h3>
              <p className="text-sm text-white/70 leading-relaxed">
                Share your suburb, site stage and plans for a tailored scope review from GGD GROUP PTY LTD.
              </p>
              <Link
                href="/quote"
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#D89A3C] hover:bg-[#E5AC4E] text-[#141517] py-3.5 text-xs font-bold uppercase tracking-[0.14em] transition-colors"
              >
                Request a Quote <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="rounded-2xl bg-white border border-[#D4CFC5] p-6 space-y-4">
              <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8F5E3F]">
                Related Services
              </h4>
              <ul className="divide-y divide-[#E5E0D7]">
                {related.map((r) => (
                  <li key={r.id}>
                    <Link
                      href={`/services/${r.slug}`}
                      className="py-3 flex items-center justify-between text-sm font-medium text-[#141517] hover:text-[#8F5E3F] transition-colors"
                    >
                      <span>{r.title}</span>
                      <ArrowRight className="w-4 h-4 text-[#D89A3C]" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </SiteShell>
  );
}
