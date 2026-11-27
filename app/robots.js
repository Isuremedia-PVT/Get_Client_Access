import { IS_STAGING, SITE_URL } from "@/data/site";

export const dynamic = "force-static";

export default function robots() {
  if (IS_STAGING) return { rules: { userAgent: "*", disallow: "/" } };
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${SITE_URL}/sitemap.xml` };
}
