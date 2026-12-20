import { staffPage, type StaffParams } from "@/components/staff/access";

export default function Page(props: StaffParams) {
  return staffPage(props, "settings");
}
