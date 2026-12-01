export type Contributions = {
  total: number;
  days: Array<{ date: string; level: number }>;
};

// ponytail: parses GitHub's public calendar HTML (no token needed). If the markup
// changes this returns null and the page shows a profile link instead; switch to
// the GraphQL API with a token if that happens.
export async function getContributions(profileUrl: string): Promise<Contributions | null> {
  try {
    const username = new URL(profileUrl).pathname.replace(/\//g, "");
    const response = await fetch(`https://github.com/users/${username}/contributions`, {
      next: { revalidate: 86400 }
    });
    if (!response.ok) return null;
    const html = await response.text();

    const days = (html.match(/<td[^>]*>/g) ?? [])
      .flatMap((cell) => {
        const date = cell.match(/data-date="([\d-]+)"/)?.[1];
        const level = cell.match(/data-level="(\d)"/)?.[1];
        return date && level ? [{ date, level: Number(level) }] : [];
      })
      .sort((a, b) => a.date.localeCompare(b.date));
    const total = html.match(/([\d,]+)\s+contributions?\s+in the last year/)?.[1];

    return days.length && total ? { total: Number(total.replace(/,/g, "")), days } : null;
  } catch {
    return null;
  }
}
