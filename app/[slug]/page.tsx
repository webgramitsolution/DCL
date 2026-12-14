import Site from "../site";
import { meta } from "../meta";
import { pages } from "../data";
import { notFound } from "next/navigation";
export const dynamicParams = false;
export function generateStaticParams() {
  return pages.slice(1).map(([slug]) => ({ slug }));
}
type Props = { params: Promise<{ slug: string }> };
async function index({ params }: Props) {
  const { slug } = await params;
  const i = pages.findIndex((p) => p[0] === slug);
  if (i < 1) notFound();
  return i;
}
export async function generateMetadata(p: Props) {
  return meta(await index(p));
}
export default async function Page(p: Props) {
  return <Site i={await index(p)} />;
}
