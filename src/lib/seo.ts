import type { Metadata } from "next";
import { branches, site, type Branch } from "@/content/site";
import type { QA } from "@/content/types";
import { stripRich } from "@/components/Rich";

export function pageMeta({ title, description, path, type = "website", image }: { title: string; description: string; path: string; type?: "website" | "article"; image?: string }): Metadata {
  const url = `${site.url}${path}`;
  const img = image ? { url: `${site.url}${image}` } : { url: `${site.url}/og-de-goudman.jpg`, width: 1200, height: 630 };
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, type, locale: "nl_NL", siteName: site.name, images: [img] },
    twitter: { card: "summary_large_image", title, description, images: [img.url] },
  };
}

const orgId = `${site.url}/#organization`;
const branchId = (b: Branch) => `${site.url}${b.path}#vestiging`;

export const organizationLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": orgId,
      name: site.name,
      url: `${site.url}/`,
      logo: { "@type": "ImageObject", url: `${site.url}/logo-de-goudman.svg` },
      email: site.email,
      telephone: "+31591547900",
      sameAs: [site.facebook, site.instagram],
      location: Object.values(branches).map((b) => ({ "@id": branchId(b) })),
    },
    { "@type": "WebSite", "@id": `${site.url}/#website`, url: `${site.url}/`, name: site.name, inLanguage: "nl-NL", publisher: { "@id": orgId } },
  ],
};

export function branchLd(b: Branch) {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": branchId(b),
    name: b.id === "emmen" ? "De Goudman Emmen" : "De Goudman, inkooppunt Coevorden",
    url: `${site.url}${b.path}`,
    parentOrganization: { "@id": orgId },
    telephone: b.phoneHref.replace("tel:", ""),
    email: site.email,
    ...(b.id === "emmen" ? { image: `${site.url}/images/winkel-emmen.webp` } : {}),
    address: { "@type": "PostalAddress", streetAddress: b.id === "emmen" ? b.street : `${b.place}, ${b.street}`, ...(b.postal ? { postalCode: b.postal } : {}), addressLocality: b.city, addressCountry: "NL" },
    hasMap: b.mapsRoute,
    openingHoursSpecification: b.hours.filter((h) => h.schema).map((h) => ({ "@type": "OpeningHoursSpecification", dayOfWeek: h.schema!.days.map((d) => `https://schema.org/${d}`), opens: h.schema!.opens, closes: h.schema!.closes })),
  };
}

export type Crumb = { name: string; path: string };
export const breadcrumbLd = (crumbs: Crumb[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: `${site.url}${c.path}` })),
});
export const faqLd = (faqs: QA[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: stripRich(f.a) } })),
});
export const serviceLd = (name: string, description: string, path: string, area: string[] = ["Emmen", "Coevorden"]) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name,
  description,
  url: `${site.url}${path}`,
  serviceType: name,
  provider: { "@id": orgId },
  areaServed: area.map((n) => ({ "@type": "Place", name: n })),
});
export const articleLd = (title: string, description: string, path: string, image: string) => ({
  "@context": "https://schema.org",
  "@type": "Article",
  headline: title,
  description,
  image: `${site.url}${image}`,
  mainEntityOfPage: `${site.url}${path}`,
  inLanguage: "nl-NL",
  author: { "@id": orgId },
  publisher: { "@id": orgId },
});
