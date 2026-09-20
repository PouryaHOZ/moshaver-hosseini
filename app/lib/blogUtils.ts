// Utility functions for blog pages

// Calculate reading time based on content length
export function calculateReadingTime(content: string): number {
  // Average reading speed: 200 words per minute for Persian text
  // Remove markdown syntax for word count
  const text = content.replace(/[#*`[\]()]/g, '').replace(/\n/g, ' ');
  const words = text.split(/\s+/).filter(word => word.length > 0);
  const readingTime = Math.ceil(words.length / 200);
  return readingTime < 1 ? 1 : readingTime; // Minimum 1 minute
}

// FIX AUD-090 (P2): clean summary extraction without markdown syntax.
// Strips code blocks, headers, links, images, bold/italic/strike, lists,
// blockquotes; collapses whitespace; truncates to maxLength with ellipsis.
export function stripMarkdown(content: string, maxLength: number = 150): string {
  const text = content
    // Code blocks (```...```)
    .replace(/```[\s\S]*?```/g, ' ')
    // Inline code (`code`)
    .replace(/`([^`\n]+)`/g, '$1')
    // Images (![alt](url)) -> keep alt text
    .replace(/!\[([^\]]*)\]\([^)]+\)/g, '$1')
    // Links ([text](url)) -> keep text
    .replace(/\[([^\]]*)\]\([^)]+\)/g, '$1')
    // Headers (# ## ### etc.)
    .replace(/^#{1,6}\s+/gm, '')
    // Unordered list markers (- * +)
    .replace(/^\s*[-*+]\s+/gm, '')
    // Ordered list markers (1. 2. etc.)
    .replace(/^\s*\d+\.\s+/gm, '')
    // Blockquotes (>)
    .replace(/^>\s+/gm, '')
    // Bold/italic/strike (**text** _text_ ~~text~~)
    .replace(/[*_~]+([^*_~\n]+)[*_~]+/g, '$1')
    // Horizontal rules (--- *** ___)
    .replace(/^[-*_]{3,}\s*$/gm, '')
    // Collapse multiple newlines
    .replace(/\n{2,}/g, '\n')
    // Collapse multiple spaces (but keep newlines)
    .replace(/[ \t]+/g, ' ')
    .trim();

  if (text.length <= maxLength) return text;
  // Try to cut at a word boundary
  const truncated = text.substring(0, maxLength);
  const lastSpace = truncated.lastIndexOf(' ');
  const cut = lastSpace > maxLength * 0.6 ? lastSpace : maxLength;
  return text.substring(0, cut).trim() + '...';
}
