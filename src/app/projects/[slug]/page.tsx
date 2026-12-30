import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, MapPin } from "lucide-react";
import { readDb } from "@/lib/db";
import { SiteShell } from "@/components/SiteShell";
import { PageHeader } from "@/components/PageHeader";
import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const db = readDb();
  const project = db.projects.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const db = readDb();
  const project = db.projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const related = db.projects.filter((p) => p.slug !== project.slug).slice(0, 3);

  return (
    <SiteShell content={db.siteContent} transparentHero>
      <PageHeader
        eyebrow={project.category}
        title={project.title}
        description={project.summary}
        image={project.imageUrl}
      />

      <section className="py-20 bg-[#F3F1EC]">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-8 space-y-8">
              <div className="aspect-[16/10] rounded-2xl overflow-hidden border border-[#D4CFC5] bg-[#141517]">
                <img
                  src={project.imageUrl}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {project.isPlaceholder && (
                <div className="rounded-xl bg-[#E5E0D7] border border-[#D4CFC5] px-5 py-4 text-xs text-[#3C3A36]">
                  <strong className="text-[#141517]">Reference Study Notice: </strong>
                  This entry illustrates architectural brickwork direction and scope structure. Actual completed client photography can be published through the Admin CMS.
                </div>
              )}

              <div className="space-y-4">
                <h2 className="font-display text-3xl font-medium text-[#141517]">
                  Overview
                </h2>
                <p className="text-base text-[#4B4843] leading-relaxed">
                  {project.description}
                </p>
              </div>

              {project.beforeImageUrl && project.afterImageUrl && (
                <div className="space-y-4">
                  <h3 className="font-display text-2xl font-medium text-[#141517]">
                    Stage Comparison
                  </h3>
                  <BeforeAfterSlider
                    beforeImage={project.beforeImageUrl}
                    afterImage={project.afterImageUrl}
                    beforeLabel="Construction Stage"
                    afterLabel="Completed Aesthetic"
                  />
                </div>
              )}
            </div>

            <aside className="lg:col-span-4 space-y-6">
              <div className="rounded-2xl bg-white border border-[#D4CFC5] p-7 space-y-5">
                <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8F5E3F]">
                  Project Details
                </h3>
                <dl className="space-y-4 text-sm">
                  <div>
                    <dt className="text-[10.5px] uppercase tracking-[0.16em] text-[#6B6862]">Category</dt>
                    <dd className="font-medium text-[#141517] mt-0.5">{project.category}</dd>
                  </div>
                  <div>
                    <dt className="text-[10.5px] uppercase tracking-[0.16em] text-[#6B6862]">Location</dt>
                    <dd className="font-medium text-[#141517] mt-0.5 inline-flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#D89A3C]" />
                      {project.location}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[10.5px] uppercase tracking-[0.16em] text-[#6B6862]">Status</dt>
                    <dd className="font-medium text-[#141517] mt-0.5">{project.status || project.year}</dd>
                  </div>
                </dl>

                <div className="pt-4 border-t border-[#E5E0D7] space-y-2.5">
                  <p className="text-[10.5px] uppercase tracking-[0.16em] text-[#6B6862]">
                    Scope Highlights
                  </p>
                  <ul className="space-y-2">
                    {project.scope.map((s) => (
                      <li key={s} className="flex items-start gap-2 text-xs text-[#3C3A36]">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#D89A3C] shrink-0 mt-0.5" />
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href="/quote"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#D89A3C] hover:bg-[#E5AC4E] text-[#141517] py-3.5 text-xs font-bold uppercase tracking-[0.14em] transition-colors"
                >
                  Request Similar Project <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </aside>
          </div>

          <div className="pt-8 border-t border-[#D4CFC5] flex items-center justify-between">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#141517] hover:text-[#8F5E3F]"
            >
              <ArrowLeft className="w-4 h-4" /> All Projects
            </Link>
            <div className="hidden sm:flex items-center gap-5 text-xs text-[#6B6862]">
              {related.map((r) => (
                <Link
                  key={r.id}
                  href={`/projects/${r.slug}`}
                  className="hover:text-[#141517]"
                >
                  {r.title}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
