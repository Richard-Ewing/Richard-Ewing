import fs from 'node:fs';
import path from 'node:path';

const FEEDS = [
  'https://www.richardewing.io/feed.xml',
  'https://theaieconomist.beehiiv.com/feed',
];

const START_MARKER = '<!-- WRITING:START -->';
const END_MARKER = '<!-- WRITING:END -->';
const MAX_ITEMS = 5;

function decodeEntities(str) {
  return str
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/[\u2013\u2014]/g, '-')
    .replace(/\s+/g, ' ')
    .trim();
}

function parseRssItems(xml) {
  const items = [];
  const itemMatches = xml.matchAll(/<item\b[^>]*>([\s\S]*?)<\/item>/gi);
  for (const match of itemMatches) {
    const block = match[1];
    const titleMatch = block.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i);
    const linkMatch = block.match(/<link\b[^>]*>([\s\S]*?)<\/link>/i);
    const dateMatch = block.match(/<pubDate\b[^>]*>([\s\S]*?)<\/pubDate>/i);
    if (!titleMatch || !linkMatch) continue;
    const title = decodeEntities(titleMatch[1]);
    const link = decodeEntities(linkMatch[1]);
    if (!title || !link.startsWith('http')) continue;
    let dateLabel = '';
    if (dateMatch) {
      const parsed = new Date(decodeEntities(dateMatch[1]));
      if (!Number.isNaN(parsed.getTime())) {
        dateLabel = parsed.toISOString().slice(0, 10);
      }
    }
    items.push({ title, link, dateLabel });
    if (items.length >= MAX_ITEMS) break;
  }
  return items;
}

async function fetchLatestItems() {
  for (const feedUrl of FEEDS) {
    try {
      const res = await fetch(feedUrl, {
        headers: { 'User-Agent': 'Richard-Ewing-Profile-Updater/1.0' },
      });
      if (!res.ok) continue;
      const xml = await res.text();
      const items = parseRssItems(xml);
      if (items.length > 0) return items;
    } catch {
      // Try next feed
    }
  }
  throw new Error('Unable to fetch RSS items from any configured feed.');
}

async function main() {
  const readmePath = path.resolve(process.cwd(), 'README.md');
  const current = fs.readFileSync(readmePath, 'utf8');
  const startIdx = current.indexOf(START_MARKER);
  const endIdx = current.indexOf(END_MARKER);
  if (startIdx === -1 || endIdx === -1 || endIdx < startIdx) {
    throw new Error('Missing WRITING markers in README.md');
  }

  const items = await fetchLatestItems();
  const lines = items.map(item =>
    item.dateLabel
      ? `- [${item.title}](${item.link}) (${item.dateLabel})`
      : `- [${item.title}](${item.link})`
  );

  const replacement = `${START_MARKER}\n${lines.join('\n')}\n${END_MARKER}`;
  const updated =
    current.slice(0, startIdx) +
    replacement +
    current.slice(endIdx + END_MARKER.length);

  if (updated !== current) {
    fs.writeFileSync(readmePath, updated, 'utf8');
    console.log(`Updated README.md with ${items.length} latest articles.`);
  } else {
    console.log('README.md already up to date.');
  }
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
