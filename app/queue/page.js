import PageWrapper from "@/components/layout/PageWrapper";
import QueueClient from "./QueueClient";

export const metadata = { title: "My Queue — Waitless" };

export default function QueuePage() {
  return (
    <PageWrapper>
      <QueueClient />
    </PageWrapper>
  );
}
