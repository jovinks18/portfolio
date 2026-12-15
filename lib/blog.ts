import fs from "node:fs";
import path from "node:path";
import { cache, type ReactElement } from "react";
import { compileMDX } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import { z } from "zod";
import { mdxComponents } from "@/components/blog/MdxComponents";

/** Blog posts live here, one .mdx file per post. The file name is the URL slug. */
const BLOG_DIR = path.join(process.cwd(), "content", "blog");

/** Frontmatter every post must have. A post that fails this stops the build. */
const frontmatterSchema = z
  .object({
    title: z.string().trim().min(1),
    publishedAt: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}$/, "must be YYYY-MM-DD")
      .refine((d) => {
        const t = Date.parse(`${d}T00:00:00Z`);
        return !Number.isNaN(t) && new Date(t).toISOString().startsWith(d);
      }, "is not a real date"),
    summary: z.string().trim().min(1),
    author: z.string().trim().min(1),
    tags: z.array(z.string().trim().min(1)).min(1),
    /** Optional. Breaks ties between posts from the same day: the higher number counts as newer. */
    order: z.number().int().default(0),
  })
  .strict();

export type PostMeta = z.infer<typeof frontmatterSchema> & {
  slug: string;
  readingMinutes: number;
};

export type Post = PostMeta & { content: ReactElement };

const WORDS_PER_MINUTE = 220;

function readingMinutes(source: string) {
  const body = source.replace(/^---[\s\S]*?---/, "");
  const words = body.match(/[A-Za-z0-9\u00c0-\u024f][A-Za-z0-9\u00c0-\u024f'\u2019-]*/g)?.length ?? 0;
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}

export function getPostSlugs(): string[] {
  if (!fs.existsSync(BLOG_DIR)) return [];
  return fs
    .readdirSync(BLOG_DIR)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => f.replace(/\.mdx$/, ""));
}

/** Reads, validates and compiles one post. Throws (failing the build) if its frontmatter is invalid. */
export const getPost = cache(async (slug: string): Promise<Post | null> => {
  const file = path.join(BLOG_DIR, `${slug}.mdx`);
  if (!getPostSlugs().includes(slug)) return null;
  const source = fs.readFileSync(file, "utf8");

  const { content, frontmatter } = await compileMDX<Record<string, unknown>>({
    source,
    components: mdxComponents,
    options: { parseFrontmatter: true, mdxOptions: { remarkPlugins: [remarkGfm] } },
  });

  const parsed = frontmatterSchema.safeParse(frontmatter);
  if (!parsed.success) {
    const issues = parsed.error.issues
      .map((i) => `  - ${i.path.join(".") || "(frontmatter)"}: ${i.message}`)
      .join("\n");
    throw new Error(`Invalid frontmatter in content/blog/${slug}.mdx:\n${issues}`);
  }

  return { ...parsed.data, slug, readingMinutes: readingMinutes(source), content };
});

/** All posts, newest first. */
export const getAllPosts = cache(async (): Promise<PostMeta[]> => {
  const posts = await Promise.all(getPostSlugs().map((s) => getPost(s)));
  return posts
    .filter((p): p is Post => p !== null)
    .map((p): PostMeta => ({
      slug: p.slug,
      title: p.title,
      publishedAt: p.publishedAt,
      summary: p.summary,
      author: p.author,
      tags: p.tags,
      order: p.order,
      readingMinutes: p.readingMinutes,
    }))
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt) || b.order - a.order || a.title.localeCompare(b.title));
});

/** "Dec 14, 2026". Read as UTC so the date never shifts a day. */
export function formatPostDate(date: string) {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}
