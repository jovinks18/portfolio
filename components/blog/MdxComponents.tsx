import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import type { MDXComponents } from "mdx/types";

/* Styles for every element a post's MDX can produce, built from the site's
   bn-* tokens so posts follow the Lumia and Classic looks and light/dark. */

function text(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(text).join("");
  if (node && typeof node === "object" && "props" in node) {
    return text((node as { props: { children?: ReactNode } }).props.children);
  }
  return "";
}

/** "The problem" -> "the-problem", for heading anchors. */
function anchor(children: ReactNode) {
  return text(children)
    .toLowerCase()
    .replace(/[^a-z0-9\u00c0-\u024f]+/g, "-")
    .replace(/^-|-$/g, "");
}

function A({ href = "", children, ...rest }: ComponentPropsWithoutRef<"a">) {
  const cls =
    "font-medium text-bn-fg underline decoration-[color:var(--bn-faint)] decoration-1 underline-offset-[3px] transition-colors hover:decoration-[color:var(--bn-fg)]";
  if (href.startsWith("/") || href.startsWith("#")) {
    return (
      <Link href={href} className={cls} {...rest}>
        {children}
      </Link>
    );
  }
  const external = /^https?:/.test(href);
  return (
    <a
      href={href}
      className={cls}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...rest}
    >
      {children}
    </a>
  );
}

export const mdxComponents: MDXComponents = {
  h1: ({ children, ...p }) => (
    <h2 {...p} className="bn-post-heading mt-12 font-display text-2xl font-semibold tracking-tight text-bn-fg">
      {children}
    </h2>
  ),
  h2: ({ children, ...p }) => (
    <h2 id={anchor(children)} {...p} className="bn-post-heading mt-12 scroll-mt-24 font-display text-2xl font-semibold tracking-tight text-bn-fg">
      {children}
    </h2>
  ),
  h3: ({ children, ...p }) => (
    <h3 id={anchor(children)} {...p} className="bn-post-heading mt-8 scroll-mt-24 font-display text-lg font-semibold tracking-tight text-bn-fg">
      {children}
    </h3>
  ),
  h4: ({ children, ...p }) => (
    <h4 {...p} className="mt-6 text-[15px] font-semibold text-bn-fg">
      {children}
    </h4>
  ),
  p: (p) => <p {...p} className="mt-5 text-[15px] leading-[1.75] text-bn-fg sm:text-base" />,
  a: A,
  strong: (p) => <strong {...p} className="font-semibold text-bn-fg" />,
  em: (p) => <em {...p} className="italic" />,
  ul: (p) => (
    <ul
      {...p}
      className="mt-5 list-disc space-y-2 pl-5 text-[15px] leading-[1.7] text-bn-fg marker:text-[color:var(--bn-faint)] sm:text-base"
    />
  ),
  ol: (p) => (
    <ol
      {...p}
      className="mt-5 list-decimal space-y-2 pl-5 text-[15px] leading-[1.7] text-bn-fg marker:text-[color:var(--bn-muted)] sm:text-base"
    />
  ),
  li: (p) => <li {...p} className="pl-1 [&>p]:mt-2 [&>ul]:mt-2" />,
  blockquote: (p) => (
    <blockquote
      {...p}
      className="mt-6 border-l-2 border-[color:var(--bn-accent)] bg-bn-raised py-3 pl-5 pr-4 text-bn-muted [&>p:first-child]:mt-0 [&>p]:text-[14px] [&>p]:leading-relaxed [&>p]:text-bn-muted"
    />
  ),
  hr: () => <hr className="my-10 border-0 border-t border-bn-line" />,
  // Inline code. Code inside <pre> is reset by `.bn-post pre code` in globals.css.
  code: (p) => (
    <code
      {...p}
      className="rounded border border-bn-line bg-bn-raised px-1.5 py-0.5 font-mono text-[0.86em] text-bn-fg"
    />
  ),
  pre: (p) => (
    <pre
      {...p}
      // Focusable so keyboard users can scroll wide code sideways.
      // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
      tabIndex={0}
      className="mt-6 max-w-full overflow-x-auto rounded-xl border border-bn-line bg-bn-raised p-4 font-mono text-[13px] leading-relaxed text-bn-fg focus-visible:outline focus-visible:outline-2 focus-visible:outline-[color:var(--bn-fg)]"
    />
  ),
  table: (p) => (
    <div
      className="mt-6 max-w-full overflow-x-auto rounded-xl border border-bn-line focus-visible:outline focus-visible:outline-2 focus-visible:outline-[color:var(--bn-fg)]"
      // Focusable so keyboard users can scroll wide tables sideways.
      // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
      tabIndex={0}
      role="region"
      aria-label="Table (scrolls sideways)"
    >
      <table {...p} className="w-full min-w-[560px] border-collapse text-left text-[13px] sm:text-sm" />
    </div>
  ),
  thead: (p) => <thead {...p} className="bg-bn-raised" />,
  th: (p) => (
    <th
      {...p}
      className="border-b border-bn-line px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-bn-muted"
    />
  ),
  td: (p) => <td {...p} className="border-b border-bn-line px-4 py-2.5 align-top text-bn-fg" />,
  tr: (p) => <tr {...p} className="[&:last-child>td]:border-b-0" />,
  img: ({ alt = "", ...p }) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img alt={alt} {...p} className="mt-6 h-auto max-w-full rounded-xl border border-bn-line" />
  ),
};
