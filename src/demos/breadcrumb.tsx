import { Breadcrumb } from "@/components/persona/breadcrumb";

export default function BreadcrumbDemo() {
  return <Breadcrumb items={[{ label: "Museum", href: "#/components/breadcrumb" }, { label: "Third floor", href: "#/components/breadcrumb" }, { label: "Vault" }]} />;
}
