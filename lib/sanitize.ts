export function sanitizeForSubject(input: string): string {
  return input.replace(/[\r\n]/g, "").trim();
}