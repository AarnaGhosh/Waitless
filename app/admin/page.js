import PageWrapper from "@/components/layout/PageWrapper";
import AdminClient from "./AdminClient";

export const metadata = { title: "Admin — Waitless" };

export default function AdminPage() {
  return (
    <PageWrapper>
      <AdminClient />
    </PageWrapper>
  );
}
