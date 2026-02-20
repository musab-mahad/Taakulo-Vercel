import ManageLayoutClient from "@/components/fundraisers/manage/ManageLayoutClient";

export default function Layout({ children }: { children: React.ReactNode }) {
  return <ManageLayoutClient>{children}</ManageLayoutClient>;
}
