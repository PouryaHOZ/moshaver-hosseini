// Utility functions for blog pages

// Calculate reading time based on content length
export function calculateReadingTime(content: string): number {
  // Average reading speed: 200 words per minute for Persian text
  // Remove markdown syntax for word count
  const text = content.replace(/[#*`\[\]()]/g, '').replace(/\n/g, ' ');
  const words = text.split(/\s+/).filter(word => word.length > 0);
  const readingTime = Math.ceil(words.length / 200);
  return readingTime < 1 ? 1 : readingTime; // Minimum 1 minute
}
