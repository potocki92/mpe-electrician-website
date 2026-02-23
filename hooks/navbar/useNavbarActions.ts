"use client";

import { useRouter } from "next/navigation";
import { NAVBAR_SCROLL_OFFSET } from "./navbarScrollConfig";
import { useNavbar } from "./useNavbar";

export const useNavbarActions = () => {
  const { closeMobileMenu } = useNavbar();
  const router = useRouter();

  const scrollToTarget = (id: string) => {
    const element = document.getElementById(id);
    if (!element) return;

    const navbar = document.getElementById("site-navbar");
    const navbarHeight = navbar?.offsetHeight ?? 0;

    const targetPosition =
      element.offsetTop - navbarHeight - NAVBAR_SCROLL_OFFSET;

    window.scrollTo({
      top: targetPosition,
      behavior: "smooth",
    });
  };

  const handleSmoothScroll =
    (href: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
      e.preventDefault();

      closeMobileMenu();

      const id = href.replace("#", "");

      router.push(`/#${id}`, { scroll: false });

      requestAnimationFrame(() => {
        scrollToTarget(id);
      });
    };

  return { handleSmoothScroll };
};