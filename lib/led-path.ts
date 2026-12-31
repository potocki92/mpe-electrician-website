// Leave room for the halo even when mobile cards have only 16px of padding.
export function railX(left: number) {
  return Math.max(4, Math.round(left - Math.min(24, Math.max(8, left / 2))));
}

export function railSegment(start: number, end: number, height: number, remaining: number) {
  // On short pages the contact badge might never reach the focus line.
  const focus = height * 0.6;
  const finish = Math.max(0, 1 - Math.max(0, remaining) / (height * 0.4));
  const scan = focus + Math.max(0, end - focus) * finish;
  const head = Math.min(end, scan);
  if (head <= start || head < -48) return null;
  return { top: Math.max(start, -48), head };
}
