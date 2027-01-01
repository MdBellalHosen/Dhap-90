import { NoPage } from "@/components/no-page";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className="mx-auto max-w-prose px-5 py-16">
      <NoPage />
    </main>
  );
}
