import Link from "next/link";

/** What stands on a page that does not exist. The layout around it brings the <main>. */
export function NoPage() {
  return (
    <div className="max-w-prose">
      <h1 className="text-3xl font-bold">There is no page here</h1>
      <p lang="bn" className="text-xl font-semibold">
        এখানে কোনো page নেই
      </p>
      <Link href="/" className="button button-main mt-6">
        Go to Today
      </Link>
    </div>
  );
}
