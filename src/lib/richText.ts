/** Splits copy into paragraphs (on a blank line) and finds `[words](url)` links in each. */

export type RichPart = string | { text: string; href: string };

const LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g;

export function paragraphs(text: string): RichPart[][] {
  return text.split("\n\n").map((paragraph) => {
    const parts: RichPart[] = [];
    let last = 0;
    for (const match of paragraph.matchAll(LINK)) {
      if (match.index > last) parts.push(paragraph.slice(last, match.index));
      parts.push({ text: match[1], href: match[2] });
      last = match.index + match[0].length;
    }
    if (last < paragraph.length) parts.push(paragraph.slice(last));
    return parts;
  });
}
