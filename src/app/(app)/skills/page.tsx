import { PageHeader } from "@/components/PageHeader";
import { SkillCatalog, type SkillCardData } from "@/components/SkillCatalog";
import { skills } from "@/lib/seed/skills";

export const dynamic = "force-dynamic";

export default function SkillsPage() {
  // Project to serializable data (drops the demo() function) for the client.
  const cards: SkillCardData[] = skills.map((s) => ({
    id: s.id,
    name: s.name,
    summary: s.summary,
    category: s.category,
    icon: s.icon,
    tags: s.tags,
    owner: s.owner,
    status: s.status,
    runsThisMonth: s.runsThisMonth,
    avgMinutesSaved: s.avgMinutesSaved,
  }));

  return (
    <>
      <PageHeader
        eyebrow="Skills catalog"
        title="AI skills for Gepromed teams"
        description="Ready-to-run skills across regulatory, clinical, quality, funding, communication and enablement. Every skill runs offline in this demo — no OpenAI key required."
      />
      <SkillCatalog skills={cards} />
    </>
  );
}
