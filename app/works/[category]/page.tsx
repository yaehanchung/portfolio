import Works from "@/components/Works";
import { filters } from "@/lib/site";
export const metadata = { title: "Works" };
export function generateStaticParams() {
  return filters.slice(1).map(([category]) => ({ category }));
}
export default async function Page({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  return <Works slug={(await params).category} />;
}
