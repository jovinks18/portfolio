import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import BentoShell from "@/components/bento/BentoShell";
import { formatPostDate, getPost, getPostSlugs } from "@/lib/blog";

type PostPageProps = { params: { slug: string } };

/** Every post is built ahead of time; any other slug is a 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return getPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const post = await getPost(params.slug);
  if (!post) return { title: "Blog | Jovin Sivakumar" };
  const title = `${post.title} | Jovin Sivakumar`;
  return {
    title,
    description: post.summary,
    authors: [{ name: post.author }],
    keywords: post.tags,
    openGraph: {
      type: "article",
      title: post.title,
      description: post.summary,
      publishedTime: post.publishedAt,
      authors: [post.author],
      tags: post.tags,
    },
    twitter: { card: "summary", title: post.title, description: post.summary },
  };
}

export default async function BlogPost({ params }: PostPageProps) {
  const post = await getPost(params.slug);
  if (!post) notFound();

  return (
    <BentoShell className="max-w-[760px]" background="margins">
      <Link
        href="/blog"
        className="inline-flex items-center gap-1 text-xs text-bn-muted transition-colors hover:text-bn-fg"
      >
        ← All posts
      </Link>

      <article className="bn-post">
        <header className="bn-intro mt-6 border-b border-bn-line pb-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-bn-faint">Blog</p>
          <h1 className="mt-3 font-display text-3xl leading-tight tracking-tight text-bn-fg sm:text-[2.6rem]">
            {post.title}
          </h1>
          <p className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-bn-muted">
            <span>By {post.author}</span>
            <span aria-hidden>·</span>
            <time dateTime={post.publishedAt}>{formatPostDate(post.publishedAt)}</time>
            <span aria-hidden>·</span>
            <span>{post.readingMinutes} min read</span>
          </p>
          <ul className="mt-4 flex flex-wrap gap-2" aria-label="Tags">
            {post.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full border border-bn-line bg-bn-raised px-2.5 py-0.5 text-[11px] font-medium text-bn-muted"
              >
                {tag}
              </li>
            ))}
          </ul>
        </header>

        <div className="min-w-0 pb-4 pt-2">{post.content}</div>
      </article>

      <footer className="mt-12 border-t border-bn-line pt-6">
        <Link
          href="/blog"
          className="inline-flex items-center gap-1 text-sm text-bn-muted transition-colors hover:text-bn-fg"
        >
          ← Back to all posts
        </Link>
      </footer>
    </BentoShell>
  );
}
