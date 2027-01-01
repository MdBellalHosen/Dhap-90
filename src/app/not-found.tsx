import Link from "next/link";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className="mx-auto max-w-prose px-5 py-16">
      <h1 className="text-3xl font-bold">There is no page here</h1>
      <p lang="bn" className="text-xl font-semibold">
        এখানে কোনো page নেই
      </p>
      <Link href="/" className="button button-main mt-6">
        Go to Today
      </Link>
    </main>
  );
}
