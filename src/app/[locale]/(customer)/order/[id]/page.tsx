import { Tracker } from "@/components/customer/tracker";

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <Tracker key={id} id={id} />;
}
