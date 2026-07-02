import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/PageHeader";
import { Icon } from "@/components/Icon";
import { SkillRunner } from "@/components/SkillRunner";
import { getSkill, skills } from "@/lib/seed/skills";

export const dynamic = "force-dynamic";

export function generateStaticParams() {
  return skills.map((s) => ({ id: s.id }));
}

export default async function SkillDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const skill = getSkill(id);
  if (!skill) notFound();

  return (
    <>
      <Link
        href="/skills"
        className="mb-4 inline-flex items-center gap-1 text-sm font-medium text-ink-500 hover:text-brand-600"
      >
        ← All skills
      </Link>

      <PageHeader
        eyebrow={skill.category}
        title={skill.name}
        description={skill.summary}
      />

      <div className="mb-6 flex flex-wrap gap-4 text-sm">
        <span className="inline-flex items-center gap-2 rounded-xl bg-white px-3 py-2 shadow-card">
          <Icon name="users" className="h-4 w-4 text-ink-400" /> {skill.owner}
        </span>
        <span className="inline-flex items-center gap-2 rounded-xl bg-white px-3 py-2 shadow-card">
          <Icon name="sparkles" className="h-4 w-4 text-ink-400" /> {skill.model}
        </span>
        <span className="inline-flex items-center gap-2 rounded-xl bg-white px-3 py-2 shadow-card">
          <Icon name="clock" className="h-4 w-4 text-ink-400" /> ~
          {skill.avgMinutesSaved} min saved / run
        </span>
        <span className="inline-flex items-center gap-2 rounded-xl bg-white px-3 py-2 shadow-card">
          <Icon name="play" className="h-4 w-4 text-ink-400" />{" "}
          {skill.runsThisMonth} runs this month
        </span>
      </div>

      <SkillRunner skillId={skill.id} fields={skill.inputs} />
    </>
  );
}
