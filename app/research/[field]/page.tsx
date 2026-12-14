import { fields, fieldUrl } from "../../fields";
import { TopicPage } from "../../science";
import { company } from "../../data";
import { notFound } from "next/navigation";
export const dynamicParams = false;
export function generateStaticParams() {
  return fields.map(([field]) => ({ field }));
}
type Props = { params: Promise<{ field: string }> };
async function index({ params }: Props) {
  const { field } = await params;
  const n = fields.findIndex((f) => f[0] === field);
  if (n < 0) notFound();
  return n;
}
export async function generateMetadata(p: Props) {
  const n = await index(p);
  return {
    title: fields[n][1] + " | " + company,
    description: fields[n][2],
    alternates: { canonical: fieldUrl(n) },
  };
}
export default async function Page(p: Props) {
  return <TopicPage n={await index(p)} />;
}
