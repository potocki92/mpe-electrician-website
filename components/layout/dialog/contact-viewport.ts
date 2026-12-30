/** React 19 callback ref. Mounted only while the contact portal is present. */
export function bindContactViewport(scroller: HTMLDivElement | null) {
  const panel = scroller?.closest<HTMLElement>('[data-slot="drawer-content"]');
  if (!scroller || !panel) return;
  const viewport = window.visualViewport;
  let frame = 0;
  let settle = 0;

  const sync = () => {
    const height = viewport?.height ?? window.innerHeight;
    if (height <= 0) return;
    const top = viewport?.offsetTop ?? 0;
    // Keep the bottom edge at the keyboard, including Safari's automatic pan.
    // Confirmation fills the entire visible area, even during keyboard dismissal.
    panel.style.setProperty("--contact-height", height + "px");
    panel.style.setProperty("--contact-top", top + "px");
    const inset = Math.round(height * 0.05);
    panel.style.top = (top + inset) + "px";
    panel.style.bottom = "auto";
    panel.style.height = panel.style.maxHeight = (height - inset) + "px";
    panel.toggleAttribute("data-compact", height < 560);

    const field = document.activeElement;
    if (!(field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement)
      || !scroller.contains(field)) return;
    const box = scroller.getBoundingClientRect();
    const rect = field.getBoundingClientRect();
    const upper = Math.max(box.top, top) + 12;
    const lower = Math.min(box.bottom, top + height) - 16;
    if (rect.top < upper || rect.bottom > lower) {
      scroller.scrollTop += rect.top - upper - Math.max(0, (lower - upper - rect.height) / 2);
    }
  };
  const schedule = () => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(sync);
  };
  const focus = () => {
    schedule();
    // iOS may finish panning after the last viewport resize.
    clearTimeout(settle);
    settle = window.setTimeout(schedule, 400);
  };
  sync();
  viewport?.addEventListener("resize", schedule);
  viewport?.addEventListener("scroll", schedule);
  window.addEventListener("resize", schedule);
  scroller.addEventListener("focusin", focus);
  return () => {
    cancelAnimationFrame(frame);
    clearTimeout(settle);
    viewport?.removeEventListener("resize", schedule);
    viewport?.removeEventListener("scroll", schedule);
    window.removeEventListener("resize", schedule);
    scroller.removeEventListener("focusin", focus);
  };
}
