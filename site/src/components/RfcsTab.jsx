import { prs as rawPrRecords } from "virtual:awesome-rsi-rfc-prs";
import {
  buildRfcTree,
  computeRfcMeta,
  extractH1Title,
  extractRfcChanges,
  relatedRfcPrs,
  stripRfcMarkdown,
} from "artspec/browser";
import { RfcChanges, RfcIndex, RfcMeta } from "@artspec/ui-react";
import PageHead from "./PageHead.jsx";
import { TAB_PATHS, rfcPath } from "../lib/navigation.js";

const REPO_URL = "https://github.com/Prism-Shadow/awesome-rsi";

const rfcFiles = import.meta.glob("../../../rfcs/RFC-*.md", {
  query: "?raw",
  import: "default",
  eager: true,
});

const COPY = {
  en: {
    title: "Design RFCs",
    description:
      "Taxonomy contracts, dataset schemas, and architectural invariants for Awesome RSI — managed with artspec.",
    emptyTitle: "No landed RFCs yet",
    emptyBody:
      "Start the first proposal from rfcs/TEMPLATE.md using the bundled artspec-rfcs skill under .agents/skills/artspec-rfcs/.",
    backToIndex: "← All RFCs",
    viewSource: "View on GitHub",
    proposeRfc: "Authoring guide (artspec-rfcs)",
  },
  zh: {
    title: "设计 RFC",
    description: "Awesome RSI 的分类契约、数据规范与架构不变量——由 artspec 统一管理。",
    emptyTitle: "尚无已合入的 RFC",
    emptyBody:
      "可从 rfcs/TEMPLATE.md 起草首个提案，并配合仓库内置的 .agents/skills/artspec-rfcs/ Skill 撰写与校验。",
    backToIndex: "← 返回全部 RFC",
    viewSource: "在 GitHub 查看",
    proposeRfc: "查看写作规范（artspec-rfcs）",
  },
};

function loadRfcData(lang) {
  const prs = Array.isArray(rawPrRecords) ? rawPrRecords : [];
  const byId = new Map();
  for (const [path, raw] of Object.entries(rfcFiles)) {
    const file = path.slice(path.lastIndexOf("/") + 1);
    const m = /^(RFC-(\d{4})-[a-z0-9-]+?)(?:\.(zh))?\.md$/i.exec(file);
    if (!m) continue;
    const id = m[1];
    const number = `RFC-${m[2]}`;
    const isZh = Boolean(m[3]);
    const item = byId.get(id) ?? { id, slug: id.toLowerCase(), number };
    item[isZh ? "zh" : "en"] = { file, raw, title: extractH1Title(raw) ?? id };
    byId.set(id, item);
  }

  const landed = [...byId.values()]
    .sort((a, b) => a.number.localeCompare(b.number))
    .map((item) => {
      const doc = (lang === "zh" ? item.zh : item.en) ?? item.en ?? item.zh;
      const meta = computeRfcMeta(item.id, item.number, doc.raw, prs, item.en?.raw);
      const changes = extractRfcChanges(doc.raw, item.id, item.number, prs);
      return { ...item, doc, title: doc.title, meta, changes };
    });

  const rows = landed.map((item) => {
    const mainPr =
      item.meta.prs.find((pr) => pr.status === "merged") ??
      item.meta.prs.find((pr) => pr.status === "open" || pr.status === "draft") ??
      item.meta.prs[0];
    return {
      id: item.id,
      number: item.number,
      title: item.title.replace(/^RFC-\d+\s*/, "").trim() || item.title,
      href: rfcPath(item.slug),
      external: false,
      status: "merged",
      ...(mainPr ? { prNumber: mainPr.number, prHref: mainPr.url } : {}),
      ...(item.meta.version ? { version: item.meta.version } : {}),
      ...(item.meta.updatedAt ? { updatedAt: item.meta.updatedAt } : {}),
      prs: item.meta.prs,
      openEditions: prs
        .filter((pr) => pr.status === "open" || pr.status === "draft")
        .flatMap((pr) =>
          (pr.rfcs ?? [])
            .filter((r) => r.id === item.id || r.number === item.number)
            .map((r) => ({
              number: pr.number,
              title: pr.title,
              url: pr.url,
              status: pr.status,
              ...(r.version ? { version: r.version } : {}),
            })),
        ),
    };
  });

  for (const pr of prs) {
    if (pr.status !== "open" && pr.status !== "draft") continue;
    for (const ref of pr.rfcs ?? []) {
      if (byId.has(ref.id)) continue;
      const fullTitle = lang === "zh" ? (ref.titleZh ?? ref.title) : ref.title;
      rows.push({
        id: ref.id,
        number: ref.number,
        title: fullTitle.replace(/^RFC-\d+\s*/, "").trim() || fullTitle,
        href: pr.url,
        external: true,
        status: pr.status,
        prNumber: pr.number,
        prHref: pr.url,
        ...(ref.version ? { version: ref.version } : {}),
        prs: relatedRfcPrs(ref.id, ref.number, prs),
        openEditions: [],
      });
    }
  }

  const tree = buildRfcTree(rows, {
    landed: lang === "zh" ? "已合入" : "Landed",
    drafts: lang === "zh" ? "讨论中" : "In Discussion",
  });
  return { landed, tree };
}

function renderMarkdownBlocks(raw, hasFields, hasChanges) {
  const body = stripRfcMarkdown(raw, { stripHeaderFields: hasFields, stripChanges: hasChanges });
  return body
    .replace(/<!--[\s\S]*?-->/g, "")
    .trim()
    .split(/\n{2,}/)
    .map((block, idx) => {
      const trimmed = block.trim();
      if (trimmed.startsWith("### ")) {
        return <h3 key={idx} style={{ marginTop: "1.25rem", marginBottom: "0.4rem" }}>{trimmed.slice(4)}</h3>;
      }
      if (trimmed.startsWith("## ")) {
        return <h2 key={idx} style={{ marginTop: "1.75rem", marginBottom: "0.5rem" }}>{trimmed.slice(3)}</h2>;
      }
      if (trimmed.startsWith("> ")) {
        return (
          <blockquote
            key={idx}
            style={{
              margin: "0.75rem 0",
              padding: "0.5rem 1rem",
              borderLeft: "3px solid var(--accent, #2563eb)",
              opacity: 0.92,
            }}
          >
            {trimmed.replace(/^>\s?/gm, "")}
          </blockquote>
        );
      }
      if (/^[-*]\s/.test(trimmed)) {
        const items = trimmed.split("\n").map((l) => l.replace(/^[-*]\s+/, ""));
        return (
          <ul key={idx} style={{ paddingLeft: "1.25rem", margin: "0.5rem 0" }}>
            {items.map((it, i) => (
              <li key={i} style={{ marginBottom: "0.25rem" }}>{it}</li>
            ))}
          </ul>
        );
      }
      return <p key={idx} style={{ margin: "0.6rem 0", lineHeight: 1.65 }}>{trimmed}</p>;
    });
}

export default function RfcsTab({ lang = "en", slug }) {
  const copy = COPY[lang] ?? COPY.en;
  const locale = lang === "zh" ? "zh" : "en";
  const { landed, tree } = loadRfcData(locale);

  if (slug) {
    const entry = landed.find((item) => item.slug === slug.toLowerCase());
    if (!entry) {
      return (
        <section>
          <PageHead title={copy.title} description={copy.emptyTitle}>
            <a className="detail-action" href={TAB_PATHS.rfcs}>{copy.backToIndex}</a>
          </PageHead>
        </section>
      );
    }
    return (
      <article style={{ maxWidth: "48rem" }}>
        <p style={{ marginBottom: "1rem" }}>
          <a href={TAB_PATHS.rfcs}>{copy.backToIndex}</a>
        </p>
        <PageHead title={entry.title} description={entry.doc.file}>
          <a
            className="detail-action"
            href={`${REPO_URL}/blob/main/rfcs/${entry.doc.file}`}
            target="_blank"
            rel="noreferrer"
          >
            {copy.viewSource}
          </a>
        </PageHead>
        <RfcMeta meta={entry.meta} locale={locale} />
        <div style={{ marginTop: "1.5rem" }}>
          {renderMarkdownBlocks(
            entry.doc.raw,
            Boolean(entry.meta.fields?.length),
            Boolean(entry.changes?.releases.length),
          )}
        </div>
        {entry.changes ? (
          <RfcChanges heading={entry.changes.heading} releases={entry.changes.releases} />
        ) : null}
      </article>
    );
  }

  return (
    <section>
      <PageHead title={copy.title} description={copy.description}>
        <a
          className="detail-action"
          href={`${REPO_URL}/blob/main/rfcs/README.md`}
          target="_blank"
          rel="noreferrer"
        >
          {copy.proposeRfc}
        </a>
      </PageHead>

      {tree.length === 0 ? (
        <div
          style={{
            marginTop: "1.5rem",
            padding: "1.25rem 1.5rem",
            border: "1px solid var(--border, rgba(128,128,128,0.22))",
            borderRadius: "0.5rem",
          }}
        >
          <h2 style={{ margin: "0 0 0.4rem", fontSize: "1.05rem" }}>{copy.emptyTitle}</h2>
          <p style={{ margin: 0, opacity: 0.8 }}>{copy.emptyBody}</p>
        </div>
      ) : (
        <div style={{ marginTop: "1.5rem" }}>
          <RfcIndex tree={tree} locale={locale} />
        </div>
      )}
    </section>
  );
}
