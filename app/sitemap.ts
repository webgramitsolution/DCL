import { fields, fieldUrl } from "./fields";
import { base } from "./meta";
import { pages, url } from "./data";
export default function sitemap() {
  return pages
    .map((_, i) => ({ url: base + url(i) }))
    .concat(fields.map((_, i) => ({ url: base + fieldUrl(i) })));
}
