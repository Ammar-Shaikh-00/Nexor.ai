/** Public site config — prefer www as the single canonical host */
export const BRAND_NAME = "MindVersa";
export const BRAND_DOMAIN = "www.mindversa.dev";

export const CONTACT_EMAIL =
  process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "hello@mindversa.dev";

export const CONTACT_MAILTO = `mailto:${CONTACT_EMAIL}`;

/** Display format for UI */
export const CONTACT_PHONE =
  process.env.NEXT_PUBLIC_CONTACT_PHONE ?? "+92 330 8422583";

/** E.164 for tel: links */
export const CONTACT_TEL =
  process.env.NEXT_PUBLIC_CONTACT_TEL ?? "+923308422583";

/** Always normalize to https://www.mindversa.dev (no trailing slash) */
function normalizeSiteUrl(raw: string) {
  try {
    const url = new URL(raw.trim());
    const host = url.hostname.replace(/^www\./, "");
    if (host === "mindversa.dev") {
      return "https://www.mindversa.dev";
    }
    return `${url.protocol}//${url.host}`.replace(/\/$/, "");
  } catch {
    return "https://www.mindversa.dev";
  }
}

export const SITE_URL = normalizeSiteUrl(
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.mindversa.dev",
);

export const SOCIAL_LINKS = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/ammar-shaikh-oo7",
  },
  {
    label: "GitHub",
    href: "https://github.com/Ammar-Shaikh-00",
  },
  {
    label: "Upwork",
    href: "https://www.upwork.com/freelancers/~017a527bf077a1a1bb",
  },
] as const;
