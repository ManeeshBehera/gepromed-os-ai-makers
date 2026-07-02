"use server";

import { getSessionUser } from "@/lib/auth";
import { getSkill } from "@/lib/seed/skills";
import { recordRun } from "@/lib/store";

export interface RunState {
  output?: string;
  minutesSaved?: number;
  usedLiveModel?: boolean;
  error?: string;
}

export async function runSkillAction(
  _prev: RunState,
  formData: FormData,
): Promise<RunState> {
  const user = await getSessionUser();
  if (!user) return { error: "Your session expired. Please sign in again." };

  const skillId = String(formData.get("__skillId") || "");
  const skill = getSkill(skillId);
  if (!skill) return { error: "Skill not found." };

  const values: Record<string, string> = {};
  for (const field of skill.inputs) {
    values[field.name] = String(formData.get(field.name) || "").trim();
  }

  // Offline, deterministic generation — the whole point of DEMO MODE.
  // (When OPENAI_API_KEY is later provided, this is where live routing would go.)
  const output = skill.demo(values);

  recordRun({
    skillId: skill.id,
    skillName: skill.name,
    user: user.email,
    minutesSaved: skill.avgMinutesSaved,
  });

  return {
    output,
    minutesSaved: skill.avgMinutesSaved,
    usedLiveModel: false,
  };
}
