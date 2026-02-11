import { useLayoutEffect, useState } from "react";

export const usePortalTarget = (portalTargetId?: string) => {
  const [portalElement, setPortalElement] = useState<HTMLElement | null>(null);

  useLayoutEffect(() => {
    if (!portalTargetId) return;

    const updateElement = () => {
      const element = document.getElementById(portalTargetId);
      if (element) {
        setPortalElement(element);
      }
    };

    updateElement();

    const observer = new MutationObserver(updateElement);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => observer.disconnect();
  }, [portalTargetId]);

  return portalElement;
};
