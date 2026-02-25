export function sanitizeMarkdown(input: string): string {
  return input.replace(/<[^>]*>?/gm, "");
}

