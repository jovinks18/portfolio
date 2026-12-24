import { expect, test, type Page } from "@playwright/test";

const internalRoutes = [
  "/",
  "/cinematic",
  "/work",
  "/workflows",
  "/education",
  "/blog",
  "/blog/cutting-aircraft-turnaround-fde-case-study",
  "/blog/solving-homelessness-sf-fde-case-study",
  "/blog/pm-behavioral-interview-what-strong-answers-look-like",
  "/blog/skills-vs-subagents-claude-code",
  "/blog/gtm-alpha-three-laws-case-study",
  "/blog/gtm-built-like-a-product",
  "/blog/eleven-star-experience-case-study",
  "/projects",
  "/home",
  "/minimal",
  "/work/legali-ai",
  "/work/ab-inbev",
  "/work/maki-people",
  "/work/drc-group",
  "/work/zolostays",
];

const experienceEntries = [
  {
    route: "/work/legali-ai",
    company: "Legali AI",
    role: "Chief of Staff — Product & Operations",
    displayRole: "Chief of Staff",
    period: "May 2026–Present · San Francisco, CA",
    dates: "May 2026–Present",
    summary: "7,000+ users · 2 AI pilots · 30% fewer follow-up delays",
  },
  {
    route: "/work/ab-inbev",
    company: "AB InBev Europe",
    role: "Data Analyst · BI Product Owner",
    displayRole: "Product Owner",
    period: "Feb 2025–May 2025 · Prague, Czechia",
    dates: "Feb 2025–May 2025",
    summary: "30+ users · 6 markets · 20+ reporting hours saved/month",
  },
  {
    route: "/work/maki-people",
    company: "Maki People",
    role: "Customer Success",
    displayRole: "Customer Success",
    period: "Jul 2024–Jan 2025 · Paris, France",
    dates: "Jul 2024–Jan 2025",
    summary: "7 enterprise accounts · 95% on-time go-live · 6 product improvements",
  },
  {
    route: "/work/drc-group",
    company: "DRC Group",
    role: "Director - Operations",
    displayRole: "Director - Operations",
    period: "Jul 2022–Aug 2023 · The Nilgiris, India",
    dates: "Jul 2022–Aug 2023",
    summary: "20% shorter time to sale · ₹195/kg average price · 80-person workforce",
  },
  {
    route: "/work/zolostays",
    company: "Zolostays",
    role: "Product Intern",
    displayRole: "Product Intern",
    period: "Oct 2021–Mar 2022 · Bengaluru, India",
    dates: "Oct 2021–Mar 2022",
    summary: "20+ customer signals · 3 prioritized conversion blockers",
  },
] as const;

const projectRepositories = [
  ["Linea", "https://github.com/jovinks18/linea"],
  ["RavenStack CS Analysis", "https://github.com/jovinks18/ravenstack-cs-analysis"],
  ["LocalOps Agent Swarm", "https://github.com/jovinks18/localops-agent-swarm"],
  ["vocal-pantry", "https://github.com/jovinks18/vocal-pantry"],
  ["VisionAudit AI", "https://github.com/jovinks18/VisionAudit-AI"],
  ["UniMeet", "https://github.com/jovinks18/unimeet-app"],
  ["minify-context (mcx)", "https://github.com/jovinks18/minify-context"],
  ["local-schema-compiler", "https://github.com/jovinks18/local-schema-compiler"],
  ["vocal-mind", "https://github.com/jovinks18/vocal-mind"],
  ["my-dash", "https://github.com/jovinks18/my-dash"],
] as const;

for (const route of internalRoutes) {
  test(`${route} loads without a browser error`, async ({ page }) => {
    const browserErrors: string[] = [];
    page.on("pageerror", (error) => browserErrors.push(error.message));

    const response = await page.goto(route, { waitUntil: "domcontentloaded" });

    expect(response?.ok()).toBe(true);
    await expect(page.locator("body")).not.toBeEmpty();
    await expect(page.locator("main#main-content")).toHaveCount(1);
    await expect(page.locator('a.skip-link[href="#main-content"]')).toHaveCount(1);
    expect(browserErrors).toEqual([]);
  });
}

test("skip link is the first keyboard stop", async ({ page }) => {
  await page.goto("/", { waitUntil: "domcontentloaded" });

  await page.keyboard.press("Tab");
  await expect(page.locator("a.skip-link")).toBeFocused();
});

test("cinematic page has one main heading and hierarchical section headings", async ({
  page,
}) => {
  await page.goto("/cinematic", { waitUntil: "domcontentloaded" });

  await expect(page.locator("h1")).toHaveCount(1);
  await expect(page.locator("h2#education-heading")).toHaveCount(1);
  await expect(page.locator("h2#work-heading")).toHaveCount(1);
  await expect(page.locator("h2#projects-heading")).toHaveCount(1);
  await expect(page.locator("h2#contact-heading")).toHaveCount(1);
});

test("home section navigation uses real anchors", async ({ page }) => {
  await page.goto("/home", { waitUntil: "domcontentloaded" });

  for (const href of ["#education", "#experience", "#projects", "#notes", "#contact"]) {
    await expect(page.locator(`nav a[href="${href}"]`)).toHaveCount(1);
  }
});

test("reduced-motion preference enables native cinematic layout", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/cinematic", { waitUntil: "load" });

  await expect(page.locator("main.cine")).toHaveAttribute("data-motion", "reduced");
  await expect(page.locator(".panel .stage").first()).toHaveCSS("position", "relative");
  await expect(page.locator(".panel .stage").first()).toHaveCSS("transform", "none");
});

test("cinematic work links point to every work route", async ({ page }) => {
  await page.goto("/cinematic", { waitUntil: "domcontentloaded" });

  for (const route of internalRoutes.filter((route) => route.startsWith("/work/"))) {
    await expect(page.locator(`a[href="${route}"]`)).toHaveCount(1);
  }
});

test("cinematic experience rows keep details concise", async ({ page }) => {
  await page.goto("/cinematic", { waitUntil: "domcontentloaded" });

  for (const entry of experienceEntries) {
    const link = page.locator(`#work a[href="${entry.route}"]`);

    await expect(link).toHaveCount(1);
    await expect(link).toHaveAttribute(
      "aria-label",
      `View ${entry.company} — ${entry.role} experience details`
    );
    await expect(link).toContainText(entry.company);
    await expect(link).toContainText(entry.displayRole);
    await expect(link).not.toContainText(entry.dates);
    await expect(link).not.toContainText(entry.summary);
  }

  await expect(page.getByText("Earlier experience", { exact: true })).toHaveCount(0);
});

test("experience detail pages keep titles, dates, metadata, and headings consistent", async ({
  page,
}) => {
  for (const entry of experienceEntries) {
    await page.goto(entry.route, { waitUntil: "domcontentloaded" });

    await expect(page.locator("h1")).toHaveText(entry.company);
    await expect(page.locator(".work-role")).toHaveText(entry.role);
    await expect(page.locator(".work-kicker")).toHaveText(entry.period);
    await expect(page.getByRole("heading", { name: "What I owned" })).toHaveCount(1);
    await expect(page.getByRole("heading", { name: "Selected impact" })).toHaveCount(1);
    await expect(page).toHaveTitle(
      `${entry.role} at ${entry.company} | Jovin Sivakumar`
    );
  }
});

test("primary profile CTAs use the expected destinations", async ({ page }) => {
  await page.goto("/home", { waitUntil: "domcontentloaded" });

  await expect(page.locator('a[href="https://github.com/jovinks18"]')).toHaveCount(2);
  await expect(
    page.locator('a[href="https://www.linkedin.com/in/jovinks"]')
  ).toHaveCount(2);
  await expect(
    page.locator('a[href="mailto:jovin.sivakumar@berkeley.edu"]')
  ).toHaveCount(2);
});

test("every project CTA points to its confirmed GitHub repository", async ({ page }) => {
  await page.goto("/home", { waitUntil: "domcontentloaded" });

  for (const [, repository] of projectRepositories) {
    await expect(page.locator(`a[href="${repository}"]`)).toHaveCount(1);
  }
});

test("cinematic project folders expose the correct GitHub CTA", async ({ page }) => {
  await page.goto("/cinematic", { waitUntil: "load" });

  for (const [project, repository] of projectRepositories) {
    const folder = page.getByRole("button", { name: project, exact: true });
    const controlledRegion = await folder.getAttribute("aria-controls");
    const folderId = await folder.getAttribute("id");

    if (!controlledRegion || !folderId) {
      throw new Error(`${project} folder is missing disclosure identifiers`);
    }

    await expect(folder).toHaveAttribute("aria-expanded", "false");
    await folder.evaluate((button: HTMLButtonElement) => button.click());
    await expect(folder).toHaveAttribute("aria-expanded", "true");
    await expect(page.locator(`#${controlledRegion}`)).toHaveAttribute(
      "aria-labelledby",
      folderId
    );
    await expect(
      page.locator(`.folder-detail a[href="${repository}"]`)
    ).toHaveCount(1);
  }
});

test("bento home has one h1, primary nav, and links to the current role", async ({ page }) => {
  await page.goto("/", { waitUntil: "domcontentloaded" });

  await expect(page.locator("h1")).toHaveCount(1);
  await expect(page.locator("h1")).toHaveText("Jovin Sivakumar");
  for (const href of ["/", "/work", "/projects"]) {
    await expect(page.locator(`nav[aria-label="Primary"] a[href="${href}"]`)).toHaveCount(1);
  }
  await expect(page.locator('nav[aria-label="Primary"] a[aria-current="page"]')).toHaveText("All");
  await expect(page.locator('a[href="/work/legali-ai"]')).toHaveCount(1);
  await expect(page.locator('a[href="/projects/linea"]')).toHaveCount(1);
  await expect(page.locator("form[aria-labelledby=contact-heading]")).toHaveCount(1);
});

test("theme button toggles between dark and light", async ({ page }) => {
  await page.goto("/", { waitUntil: "load" });

  const html = page.locator("html");
  await expect(html).toHaveAttribute("data-theme", "dark");
  await page.getByRole("button", { name: "Switch to light theme" }).click();
  await expect(html).toHaveAttribute("data-theme", "light");
  await page.getByRole("button", { name: "Switch to dark theme" }).click();
  await expect(html).toHaveAttribute("data-theme", "dark");
});

test("work timeline selects a role and links to its detail page", async ({ page }) => {
  await page.goto("/work", { waitUntil: "load" });

  await expect(page.getByRole("tab")).toHaveCount(experienceEntries.length);
  const current = experienceEntries[0];
  await expect(page.getByRole("tab", { selected: true })).toContainText(current.company);
  await expect(page.locator("#role-panel a")).toHaveAttribute("href", current.route);

  for (const entry of experienceEntries) {
    await page.getByRole("tab", { name: new RegExp(entry.company) }).click();
    await expect(page.getByRole("tab", { selected: true })).toContainText(entry.company);
    await expect(page.locator("#role-panel")).toContainText(entry.role);
    await expect(page.locator("#role-panel")).toContainText(entry.period);
    await expect(page.locator("#role-panel a")).toHaveAttribute("href", entry.route);
  }
});

test("project cards open detail pages that answer what, why, and how", async ({ page }) => {
  for (const [project, repository] of projectRepositories) {
    await page.goto("/projects", { waitUntil: "domcontentloaded" });
    const card = page.locator("main a", { hasText: project }).first();
    const href = await card.getAttribute("href");
    expect(href).toMatch(/^\/projects\/[a-z0-9-]+$/);
    await page.goto(href!, { waitUntil: "domcontentloaded" });
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(project);
    await expect(page.getByRole("heading", { name: "What is it?" })).toBeVisible();
    await expect(page.locator(`a[href="${repository}"]`)).toHaveCount(1);
  }
});

test("work timeline lists the most recent role first", async ({ page }) => {
  await page.goto("/work", { waitUntil: "load" });

  const tabs = page.getByRole("tab");
  for (let i = 0; i < experienceEntries.length; i++) {
    await expect(tabs.nth(i)).toContainText(experienceEntries[i].company);
    await expect(tabs.nth(i)).not.toContainText(/\d+ (mos|yrs)/);
  }
  await expect(page.locator("#projects-heading")).toHaveCount(0);

  // Lumia (default): a pivot, selected tab full strength, the rest dimmed.
  const opacities = await tabs.evaluateAll((els) => els.map((el) => getComputedStyle(el).opacity));
  expect(opacities[0]).toBe("1");
  expect(opacities.slice(1).every((o) => Number(o) < 1)).toBe(true);
  await tabs.nth(1).click();
  await expect(page.getByRole("tabpanel")).toContainText(experienceEntries[1].company.split(" ")[0]);

  // Classic: equal-size tabs.
  await page.evaluate(() => localStorage.setItem("look", JSON.stringify({ skin: "classic", accent: "#0050EF", on: "#ffffff" })));
  await page.reload({ waitUntil: "load" });
  const widths = await tabs.evaluateAll((els) => els.map((el) => Math.round(el.getBoundingClientRect().width)));
  expect(new Set(widths).size).toBe(1);
});

test("music tile shows the first playlist song with a play button", async ({ page }) => {
  await page.goto("/", { waitUntil: "load" });
  await expect(page.getByText("Instant Crush", { exact: true })).toBeVisible();
  await expect(page.getByRole("button", { name: "Play", exact: true })).toBeVisible();
  await expect(page.getByText("On repeat", { exact: true })).toBeVisible();
});

test("intro triage game can be played with buttons and keys", async ({ page }) => {
  await page.goto("/");
  const game = page.getByRole("region", { name: /chief of staff simulator/i });
  await game.getByRole("button", { name: "Try my job" }).click();
  const inbox = game.getByText(/^Inbox/);
  await expect(inbox).toBeVisible();
  await game.getByRole("button", { name: /Ship/ }).click();
  await page.keyboard.press("ArrowLeft");
  await expect(game.getByRole("button", { name: /Kill/ })).toBeVisible();
});

test("work page shows life updates newest first instead of leadership", async ({ page }) => {
  await page.goto("/work");
  await expect(page.getByRole("heading", { name: "Life updates" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Leadership" })).toHaveCount(0);
  const dates = await page.locator("section[aria-labelledby=updates-heading] ol time").evaluateAll((els) =>
    els.map((el) => el.getAttribute("datetime") ?? ""),
  );
  expect(dates.length).toBeGreaterThan(0);
  expect([...dates].sort().reverse()).toEqual(dates);
});

test("workflows page shows ten workflows with labelled tool logos", async ({ page }) => {
  await page.goto("/workflows");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Workflows");
  const cards = page.locator("main article");
  await expect(cards).toHaveCount(10);
  for (let i = 0; i < 10; i++) {
    const card = cards.nth(i);
    await expect(card.getByText("Fixes", { exact: true })).toBeVisible();
    await expect(card.getByText("How", { exact: true })).toBeVisible();
    await expect(card.getByText("Result:")).toBeVisible();
    expect(await card.getByRole("img", { name: / logo$/ }).count()).toBeGreaterThan(1);
  }
  await expect(page.getByRole("img", { name: /placeholder/ })).toHaveCount(0);
  const broken = await page.locator("main img").evaluateAll((imgs) =>
    (imgs as HTMLImageElement[]).filter((img) => !img.complete || img.naturalWidth === 0).map((img) => img.src),
  );
  expect(broken).toEqual([]);
  await expect(page.locator('nav[aria-label="Primary"] a[aria-current="page"]')).toHaveText("Workflows");
});

test("the site starts on Lumia and visitors can choose any tile colour or Classic", async ({ page }) => {
  await page.goto("/", { waitUntil: "load" });
  const html = page.locator("html");
  const tile = page.locator(".bn-tile").first();
  await expect(html).toHaveAttribute("data-skin", "lumia");
  await expect(tile).toHaveCSS("background-color", "rgb(0, 80, 239)");
  await page.getByRole("button", { name: "Change style and colour" }).click();
  const panel = page.getByRole("group", { name: "Style and colour" });
  await expect(panel).toBeInViewport({ ratio: 1 });

  // Classic is remembered too; picking a colour switches Lumia back on.
  await panel.getByRole("button", { name: "Classic" }).click();
  await page.reload({ waitUntil: "load" });
  await expect(html).toHaveAttribute("data-skin", "classic");
  await page.getByRole("button", { name: "Change style and colour" }).click();
  // Dark colours get white text.
  await panel.getByRole("button", { name: "Crimson" }).click();
  await expect(html).toHaveAttribute("data-skin", "lumia");
  await expect(tile).toHaveCSS("background-color", "rgb(162, 0, 37)");
  await expect(tile.locator("h1")).toHaveCSS("color", "rgb(255, 255, 255)");

  // Any custom colour works too; light colours get black text.
  await panel.getByLabel("Any other colour").fill("#ffe0f0");
  await expect(tile).toHaveCSS("background-color", "rgb(255, 224, 240)");
  await expect(tile.locator("h1")).toHaveCSS("color", "rgb(0, 0, 0)");

  // The choice is remembered across pages, and Classic turns it off.
  await page.goto("/work", { waitUntil: "load" });
  await expect(page.locator(".bn-tile").first()).toHaveCSS("background-color", "rgb(255, 224, 240)");
  await page.getByRole("button", { name: "Change style and colour" }).click();
  await page.getByRole("button", { name: "Classic" }).click();
  await expect(html).toHaveAttribute("data-skin", "classic");
  await page.keyboard.press("Escape");
  await expect(page.getByRole("group", { name: "Style and colour" })).toHaveCount(0);
});

test("education tile opens the study map timeline, oldest stop first", async ({ page }) => {
  await page.goto("/");
  const tile = page.getByRole("link", { name: /^Education/ });
  await expect(tile).toContainText("Education");
  await tile.click();
  // First visit compiles the route on the dev server, which can be slow.
  await expect(page).toHaveURL(/\/education$/, { timeout: 20_000 });
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(/education/i);

  const stops = page.locator("ol > li");
  await expect(stops).toHaveCount(3);
  await expect(stops.nth(0)).toContainText("2018–2022");
  await expect(stops.nth(0)).toContainText("Lovely Professional University");
  await expect(stops.nth(1)).toContainText("EDHEC Business School");
  await expect(stops.nth(1)).toContainText("SKKU GSB");
  await expect(stops.nth(2)).toContainText("UC Berkeley Haas");

  // Scrolling to the last stop moves the map and reveals every city pin.
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await expect
    .poll(() => page.locator("svg.fixed g").evaluateAll((gs) => gs.map((g) => (g as SVGGElement).style.opacity)))
    .toEqual(["1", "1", "1", "1"]);
});

test("blog lists the first post and renders its table and code block", async ({ page }) => {
  await page.goto("/blog");
  await expect(page.getByRole("heading", { level: 1, name: /blog/i })).toBeVisible();
  const card = page.getByRole("link", { name: /Cutting Aircraft Turnaround/i });
  await expect(card).toBeVisible();
  await expect(card).toContainText("Dec 14, 2026");
  await expect(card).toContainText("case-study");
  await expect(page.locator("main ol > li").first()).toContainText("The 11-Star Experience");
  await expect(page.locator("main ol > li").nth(1)).toContainText("Go-to-Market, Built Like a Product");
  await expect(page.locator("main ol > li").nth(2)).toContainText("GTM Alpha: The Three Laws");
  await expect(page.locator("main ol > li").nth(3)).toContainText("Skills vs. Subagents in Claude Code");
  await expect(page.locator("main ol > li").nth(4)).toContainText("Six Behavioral PM Interview Questions");
  await expect(page.locator("main ol > li").nth(5)).toContainText("Three Recommendations for the Mayor");

  await card.click();
  await expect(page).toHaveURL(/\/blog\/cutting-aircraft-turnaround-fde-case-study$/, { timeout: 20_000 });
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Cutting Aircraft Turnaround");
  await expect(page.getByText(/min read/)).toBeVisible();
  await expect(page.locator("article table")).toBeVisible();
  await expect(page.locator("article pre")).toContainText("Deplaning");
  await expect(page.getByRole("link", { name: /All posts/ }).first()).toHaveAttribute("href", "/blog");

  // Nothing on the page is wider than the screen; tables and code scroll inside their box.
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(overflow).toBeLessThanOrEqual(1);
});

test("nav links to the blog", async ({ page }) => {
  await page.goto("/");
  const link = page.getByRole("navigation", { name: "Primary" }).getByRole("link", { name: "Blog" });
  await expect(link).toHaveAttribute("href", "/blog");
});

test("home shows the latest case study instead of the resume tile", async ({ page }) => {
  await page.goto("/");
  const main = page.locator("main");
  await expect(main.getByRole("link", { name: /Case studies/i })).toHaveAttribute("href", "/blog");
  // Only the newest one is on the tile.
  await expect(main.getByRole("link", { name: /Cutting Aircraft Turnaround/i })).toHaveCount(0);
  await expect(main.getByRole("link", { name: /Three Recommendations for the Mayor/i })).toHaveCount(0);
  await expect(main.getByRole("link", { name: /GTM Alpha/i })).toHaveCount(0);
  await expect(main.getByRole("link", { name: /Built Like a Product/i })).toHaveCount(0);
  await expect(main.getByRole("link", { name: /11-Star Experience/i })).toHaveAttribute(
    "href",
    "/blog/eleven-star-experience-case-study",
  );
  await expect(main.getByText("Across the world")).toHaveCount(0);
  await expect(main.getByRole("link", { name: /Résumé/ })).toHaveCount(0);
});

test("every bento page ends with the sketch footer, and it fits the screen", async ({ page }) => {
  for (const route of ["/", "/work", "/blog"]) {
    await page.goto(route);
    const footer = page.locator("footer.bn-footer");
    await footer.scrollIntoViewIfNeeded();
    await expect(footer.getByRole("img", { name: /Punjab.*Paris.*Seoul.*San Francisco/ })).toBeVisible();
    await expect(footer.getByRole("link", { name: "LinkedIn" })).toHaveAttribute("href", /linkedin\.com/);
    await expect(footer.getByRole("link", { name: "Blog" })).toHaveAttribute("href", "/blog");
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(1);
  }
});

test("footer sketch does not move when motion is reduced", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/blog");
  const sketch = page.locator(".bn-sketch");
  await sketch.scrollIntoViewIfNeeded();
  await page.waitForTimeout(600);
  expect(await sketch.getAttribute("data-draw")).toBeNull();
  expect(await sketch.evaluate((el) => el.scrollLeft)).toBe(0);
});

const dotsPicture = (page: Page) =>
  page.locator("canvas.bn-fluid").evaluate((c) => (c as HTMLCanvasElement).toDataURL());

test("fluid dots sit behind pages, except education which has its map", async ({ page }) => {
  for (const route of ["/", "/work", "/projects", "/workflows", "/blog"]) {
    await page.goto(route);
    await expect(page.locator("canvas.bn-fluid")).toHaveCount(1);
  }
  await page.goto("/education");
  await expect(page.locator("canvas.bn-fluid")).toHaveCount(0);
});

test("fluid dots move", async ({ page }) => {
  // Only the canvas matters here; the page's "load" waits on third-party embeds.
  await page.goto("/", { waitUntil: "domcontentloaded" });
  // The canvas is in the HTML before the page wakes up, so keep looking for a change.
  const first = await dotsPicture(page);
  await expect.poll(() => dotsPicture(page), { timeout: 20_000 }).not.toBe(first);
  const moving = await dotsPicture(page);
  await expect.poll(() => dotsPicture(page), { timeout: 5_000 }).not.toBe(moving);
});

test("fluid dots hold still when motion is reduced", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/", { waitUntil: "domcontentloaded" });
  // A fast page may have drawn the dots already, so look for ink, not for a change.
  const drawn = () =>
    page.locator("canvas.bn-fluid").evaluate((el) => {
      const c = el as HTMLCanvasElement;
      return c.getContext("2d")!.getImageData(0, 0, c.width, c.height).data.some((v) => v > 0);
    });
  await expect.poll(drawn, { timeout: 20_000 }).toBe(true);
  const still = await dotsPicture(page);
  await page.mouse.wheel(0, 300);
  await page.waitForTimeout(800);
  expect(await dotsPicture(page)).toBe(still);
});

test("projects and toolbox use line icons, one for each, and no emojis", async ({ page }) => {
  await page.goto("/projects");
  const icons = page.locator("main .bn-project-icon");
  expect(await icons.count()).toBeGreaterThan(0);
  const shapes = await icons.evaluateAll((els) => els.map((el) => el.querySelector("svg")?.innerHTML ?? ""));
  // A repeat would mean a project is missing its own icon.
  expect(new Set(shapes).size).toBe(shapes.length);
  expect(await page.locator("main").innerText()).not.toMatch(new RegExp("[\\u{1F300}-\\u{1FAFF}\\u2728]", "u"));
});
