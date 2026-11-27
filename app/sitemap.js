import { topics } from "@/data/topics";
import { SITE_URL } from "@/data/site";

export const dynamic = "force-static";

export default function sitemap() {
  return ["/", "/resources", "/contact", ...topics.map((t) => `/resources/${t.slug}`)].map((p) => ({ url: `${SITE_URL}${p}` }));
}
