// Utility to extract headings from Markdown content for Table of Contents

export interface TOCItem {
  id: string;
  text: string;
  level: number;
}

export function extractHeadings(content: string): TOCItem[] {
  const headingRegex = /^(#{1,6})\s+(.+)$/gm;
  const headings: TOCItem[] = [];
  let match;

  while ((match = headingRegex.exec(content)) !== null) {
    const level = match[1].length;
    const text = match[2].trim();
    // Create a URL-friendly ID from the heading text
    const id = text
      .toLowerCase()
      .replace(/[^\u0600-\u06FF\u0750-\u077F\w\s-]/g, '') // Remove special chars, keep Persian and English
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .trim();

    headings.push({
      id,
      text,
      level,
    });
  }

  return headings;
}

export function generateHeadingId(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\u0600-\u06FF\u0750-\u077F\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim();
}
