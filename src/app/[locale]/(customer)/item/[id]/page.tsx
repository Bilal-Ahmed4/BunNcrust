import { Item } from "@/components/customer/item";

export default async function Page({ params, searchParams }: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ edit?: string | string[] }>;
}) {
  const { edit } = await searchParams;
  return <Item id={(await params).id} editId={typeof edit === "string" ? edit : undefined} />;
}
