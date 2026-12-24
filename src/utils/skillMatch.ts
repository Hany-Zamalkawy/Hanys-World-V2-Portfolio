import { Skill } from "../types";

function normalize(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9\u0600-\u06ff]+/g, " ").trim();
}

export function matchesSelectedSkill(
  itemSkills: string[] | undefined,
  selectedSkill: Skill | null
): boolean {
  if (!selectedSkill) return true;
  if (!itemSkills || itemSkills.length === 0) return false;

  const tokens = [
    selectedSkill.canonicalKey,
    selectedSkill.name,
    ...(selectedSkill.matchTokens ?? []),
  ]
    .map(normalize)
    .filter((token) => token.length >= 2);

  return itemSkills.some((raw) => {
    const normalizedSkill = normalize(raw);
    return tokens.some(
      (token) =>
        normalizedSkill === token ||
        normalizedSkill.includes(token) ||
        token.includes(normalizedSkill)
    );
  });
}
