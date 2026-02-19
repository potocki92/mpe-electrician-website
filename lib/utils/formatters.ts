export const getFormattedHref = (url: string) => {
    if (url.includes("@") && !url.startsWith("mailto:")) return `mailto:${url}`;
    if (/^[+0-9\s-]+$/.test(url) && !url.startsWith("tel:"))
      return `tel:${url.replace(/\s/g, "")}`;
    return url;
  };
