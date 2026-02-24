"use client";

/**
 * Decorative blurred background lights for the contact section.
 */
export const ContactBackground = () => (
  <>
    <div className="absolute top-0 right-0 w-96 h-96 bg-yellow-500/5 rounded-full blur-[120px] pointer-events-none" />
    <div className="absolute bottom-0 left-0 w-96 h-96 bg-yellow-500/5 rounded-full blur-[120px] pointer-events-none" />
  </>
);
