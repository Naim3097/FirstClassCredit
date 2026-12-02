/**
 * Built-in FAQ answers (plain strings or JSX from src/data) → Payload rich
 * text, keeping their structure: paragraphs, line breaks, bold sub-headings,
 * bullet lists, links, and the representative-example card as a list.
 *
 * The first seed flattened every answer into one paragraph of text, which
 * lost the lists and dropped the example card entirely; `flattenedSeedText`
 * reproduces that flattening so answers still in that state can be found.
 */
import { Children, Fragment, isValidElement, type ReactElement, type ReactNode } from "react";
import RepresentativeExample, { MOTORCYCLE_EXAMPLE } from "@/components/RepresentativeExample";
import type { RichTextValue } from "./lexical";

type LNode = { type: string; version: number; [k: string]: unknown };
type Props = { children?: ReactNode; className?: string; href?: string; target?: string };

const BOLD = 1;

const textNode = (text: string, format = 0): LNode => ({
  type: "text",
  detail: 0,
  format,
  mode: "normal",
  style: "",
  text,
  version: 1,
});

const paragraph = (children: LNode[]): LNode => ({
  type: "paragraph",
  version: 1,
  direction: "ltr",
  format: "",
  indent: 0,
  textFormat: 0,
  textStyle: "",
  children,
});

const list = (tag: "ul" | "ol", items: LNode[][]): LNode => ({
  type: "list",
  listType: tag === "ul" ? "bullet" : "number",
  tag,
  start: 1,
  version: 1,
  direction: "ltr",
  format: "",
  indent: 0,
  children: items.map((children, i) => ({
    type: "listitem",
    value: i + 1,
    version: 1,
    direction: "ltr",
    format: "",
    indent: 0,
    children,
  })),
});

/** Text, links and line breaks inside one paragraph or list item. */
function inline(node: ReactNode, format = 0): LNode[] {
  if (node == null || typeof node === "boolean") return [];
  if (typeof node === "string" || typeof node === "number") {
    return String(node)
      .split("\n")
      .flatMap((part, i) => [...(i ? [{ type: "linebreak", version: 1 }] : []), textNode(part, format)]);
  }
  if (Array.isArray(node)) return node.flatMap((n) => inline(n, format));
  if (!isValidElement(node)) return [];
  const el = node as ReactElement<Props>;
  const children = el.props.children;
  if (el.type === "a") {
    return [
      {
        type: "link",
        version: 3,
        direction: "ltr",
        format: "",
        indent: 0,
        fields: { linkType: "custom", url: el.props.href ?? "", newTab: el.props.target === "_blank" },
        children: tidy(inline(children, format)),
      },
    ];
  }
  if (el.type === "br") return [{ type: "linebreak", version: 1 }];
  if (el.type === "strong" || el.type === "b") return inline(children, format | BOLD);
  return inline(children, format);
}

/** Merge neighbouring text with the same formatting; trim the ends. */
function tidy(nodes: LNode[]): LNode[] {
  const out: LNode[] = [];
  for (const n of nodes) {
    const prev = out[out.length - 1];
    if (n.type === "text" && prev?.type === "text" && prev.format === n.format) {
      prev.text = String(prev.text) + String(n.text);
    } else {
      out.push({ ...n });
    }
  }
  const first = out[0];
  if (first?.type === "text") first.text = String(first.text).trimStart();
  const last = out[out.length - 1];
  if (last?.type === "text") last.text = String(last.text).trimEnd();
  return out.filter((n) => n.type !== "text" || n.text !== "");
}

/** The example card as a list (label: value), then its footnote. */
function exampleBlocks(props: Partial<typeof MOTORCYCLE_EXAMPLE>): LNode[] {
  const p = { ...MOTORCYCLE_EXAMPLE, ...props };
  const rows = [
    ...p.rows.map((r) => [r.label, r.value]),
    [p.monthlyLabel, p.monthly],
    ...(p.final ? [[p.finalLabel, p.final]] : []),
  ];
  return [
    list(
      "ul",
      rows.map(([label, value]) => [textNode(`${label}: `), textNode(value, BOLD)]),
    ),
    ...(p.note ? [paragraph([textNode(p.note)])] : []),
  ];
}

function blocks(answer: ReactNode): LNode[] {
  const out: LNode[] = [];
  let pending: LNode[] = [];
  const flush = () => {
    const children = tidy(pending);
    if (children.length) out.push(paragraph(children));
    pending = [];
  };
  const walk = (node: ReactNode) => {
    if (node == null || typeof node === "boolean") return;
    if (typeof node === "string" || typeof node === "number") {
      // A blank line in a plain-string answer starts a new paragraph.
      String(node)
        .split(/\n{2,}/)
        .forEach((part, i) => {
          if (i) flush();
          pending.push(...inline(part));
        });
      return;
    }
    if (Array.isArray(node)) return node.forEach(walk);
    if (!isValidElement(node)) return;
    const el = node as ReactElement<Props>;
    if (el.type === Fragment) return walk(el.props.children);
    if (el.type === RepresentativeExample) {
      flush();
      out.push(...exampleBlocks(el.props as Partial<typeof MOTORCYCLE_EXAMPLE>));
      return;
    }
    if (el.type === "p") {
      flush();
      const bold = /\bfont-(semibold|bold)\b/.test(el.props.className ?? "") ? BOLD : 0;
      const children = tidy(inline(el.props.children, bold));
      if (children.length) out.push(paragraph(children));
      return;
    }
    if (el.type === "ul" || el.type === "ol") {
      flush();
      const items = Children.toArray(el.props.children)
        .filter((li) => isValidElement(li))
        .map((li) => tidy(inline((li as ReactElement<Props>).props.children)));
      out.push(list(el.type, items));
      return;
    }
    if (el.type === "div" || el.type === "section") {
      flush();
      walk(el.props.children);
      flush();
      return;
    }
    pending.push(...inline(el));
  };
  walk(answer);
  flush();
  return out;
}

/** A built-in FAQ answer as rich text with its structure kept. */
export function answerToRichText(answer: ReactNode): RichTextValue {
  const children = blocks(answer);
  return {
    root: {
      type: "root",
      version: 1,
      direction: "ltr",
      format: "",
      indent: 0,
      children: children.length ? children : [paragraph([textNode("—")])],
    },
  };
}

/** Exactly what the first seed stored: all visible text, whitespace collapsed. */
export function flattenedSeedText(answer: ReactNode): string {
  const extract = (node: unknown): string => {
    if (node == null || typeof node === "boolean") return "";
    if (typeof node === "string" || typeof node === "number") return String(node);
    if (Array.isArray(node)) return node.map(extract).join(" ");
    if (typeof node === "object" && "props" in node) {
      return extract((node as { props?: { children?: unknown } }).props?.children);
    }
    return "";
  };
  return extract(answer).replace(/\s+/g, " ").trim() || "—";
}

/** The visible text of a stored rich-text answer, whitespace collapsed. */
export function richTextPlain(value: unknown): string {
  const walk = (n: unknown): string => {
    if (!n || typeof n !== "object") return "";
    const node = n as { text?: unknown; children?: unknown[] };
    if (typeof node.text === "string") return node.text;
    return (node.children ?? []).map(walk).join(" ");
  };
  return walk((value as { root?: unknown } | null)?.root).replace(/\s+/g, " ").trim();
}

/** True when the rich text is a single paragraph of plain text. */
export function isPlainParagraph(value: unknown): boolean {
  const kids = (value as RichTextValue | null)?.root?.children ?? [];
  if (kids.length !== 1 || kids[0].type !== "paragraph") return false;
  const inner = (kids[0].children as LNode[]) ?? [];
  return inner.every((n) => n.type === "text" && n.format === 0);
}
