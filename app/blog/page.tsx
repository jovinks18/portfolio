import type { Metadata } from "next";
import Link from "next/link";
import BentoShell, { SectionIntro } from "@/components/bento/BentoShell";
import { Arrow } from "@/components/bento/Tile";
import { formatPostDate, getAllPosts } from "@/lib/blog";

const description = "Case studies and notes on operations, product and the systems that help teams decide faster.";

export const metadata: Metadata = {
  title: "Blog | Jovin Sivakumar",
  description,
  openGraph: { type: "website", title: "Blog | Jovin Sivakumar", description },
};

export default async function BlogIndex() {
  const posts = await getAllPosts();

  return (
    <BentoShell className="max-w-[880px]">
      <SectionIntro as="h1" kicker="Writing" title="Blog" lead={description} />

      {posts.length === 0 ? (
        <p className="text-sm text-bn-muted">No posts yet.</p>
      ) : (
        <ol className="grid gap-3">
          {posts.map((post) => (
            <li key={post.slug}>
              <Link
                href={`/blog/${post.slug}`}
                className="bn-tile group block p-6 transition-[transform,border-color] duration-300 hover:-translate-y-0.5 hover:border-[color:var(--bn-faint)] motion-reduce:hover:translate-y-0 sm:p-7"
              >
                <p className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-bn-muted">
                  <time dateTime={post.publishedAt}>{formatPostDate(post.publishedAt)}</time>
                  <span className="rounded-full border border-bn-line bg-bn-raised px-2.5 py-0.5 text-[11px] font-medium">
                    {post.tags[0]}
                  </span>
                </p>
                <h2 className="mt-3 font-display text-xl tracking-tight text-bn-fg sm:text-2xl">
                  {post.title} <Arrow className="text-bn-muted" />
                </h2>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-bn-muted">{post.summary}</p>
              </Link>
            </li>
          ))}
        </ol>
      )}
    </BentoShell>
  );
}
