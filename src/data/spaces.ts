export type SpaceId = "living" | "dining" | "bath" | "bedroom";

export type SpaceMeta = {
  id: SpaceId;
  label: string;
  tone: string;
  accent: string;
  description: string;
};

/** Homepage + shop space curation. */
export const SPACES: SpaceMeta[] = [
  {
    id: "living",
    label: "Living",
    tone: "Warm, grounded forms",
    accent: "bg-clay",
    description: "Planters chosen for shelves, side tables, and quiet corners of the living room.",
  },
  {
    id: "dining",
    label: "Dining",
    tone: "Tall, sculptural silhouettes",
    accent: "bg-sage",
    description: "Vertical vessels that hold presence on a dining table or console.",
  },
  {
    id: "bath",
    label: "Bath",
    tone: "Soft glazes, quiet scale",
    accent: "bg-sand",
    description: "Smaller pieces for vanities and shelves — calm, humid-friendly forms.",
  },
  {
    id: "bedroom",
    label: "Bedroom",
    tone: "Soft bedside presence",
    accent: "bg-clay",
    description: "Quiet scale for nightstands and dressers — soft light, soft forms.",
  },
];

export function getSpaceById(id: string | undefined): SpaceMeta | undefined {
  if (!id) return undefined;
  return SPACES.find((s) => s.id === id);
}

export function isSpaceId(value: string | undefined): value is SpaceId {
  return SPACES.some((s) => s.id === value);
}
