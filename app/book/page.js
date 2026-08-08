import PageWrapper from "@/components/layout/PageWrapper";
import BookClient from "./BookClient";

export const metadata = { title: "Book — Waitless" };

export default function BookPage() {
  return (
    <PageWrapper>
      <BookClient />
    </PageWrapper>
  );
}
