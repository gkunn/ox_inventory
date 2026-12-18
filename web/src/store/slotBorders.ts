export const SlotBorders: Record<string, string> = {};

export function setSlotBorders(borders?: Record<string, string>) {
  for (const key in SlotBorders) delete SlotBorders[key];
  if (!borders) return;

  for (const [itemName, color] of Object.entries(borders)) {
    if (typeof color === 'string' && color.trim() !== '') {
      SlotBorders[itemName] = color;
    }
  }
}
