import { mkdir } from 'node:fs/promises';
import sharp from 'sharp';

const cards = [
  { slug: 'default', eyebrow: 'PLATFORM EDITORIAL / VOL. 01', title: '平台工程', highlight: '连接每一份实践。', accent: '#00A88F' },
  { slug: 'articles', eyebrow: 'ORIGINAL / 原创实践', title: '真实实践', highlight: '值得被记录。', accent: '#00A88F' },
  { slug: 'translations', eyebrow: 'TRANSLATIONS / 全球经验', title: '全球经验', highlight: '抵达中文现场。', accent: '#B8B0D8' },
  { slug: 'journal', eyebrow: 'PECOMMUNITY JOURNAL', title: '平台工程动态', highlight: '月刊 · 独立归档', accent: '#FF5A36' },
  { slug: 'monthly', eyebrow: 'PECOMMUNITY JOURNAL', title: '平台工程动态', highlight: '月刊 · 独立归档', accent: '#FF5A36' },
  { slug: 'events', eyebrow: 'EVENTS / 社区现场', title: '让想法相遇', highlight: '让经验继续流动。', accent: '#FF5A36' },
  { slug: 'glossary', eyebrow: 'KNOWLEDGE MAP / 知识地图', title: '连接知识', highlight: '建立系统认知。', accent: '#00A88F' },
];

function cardSvg({ eyebrow, title, highlight, accent }) {
  return `
  <svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <pattern id="grid" width="100" height="100" patternUnits="userSpaceOnUse">
        <path d="M100 0H0V100" fill="none" stroke="#F2EADB" stroke-opacity="0.12" />
      </pattern>
    </defs>
    <rect width="1200" height="630" fill="#101614" />
    <rect width="1200" height="630" fill="url(#grid)" />
    <path d="M64 54H1136" stroke="#F2EADB" stroke-width="2" />
    <text x="64" y="96" fill="#F2EADB" font-family="IBM Plex Mono, monospace" font-size="17" letter-spacing="3">${eyebrow}</text>
    <text x="1136" y="96" text-anchor="end" fill="#F2EADB" font-family="IBM Plex Mono, monospace" font-size="17">PECommunity · China</text>
    <text x="64" y="222" fill="${accent}" font-family="Noto Sans CJK SC, PingFang SC, sans-serif" font-size="18" font-weight="600" letter-spacing="3">中文技术杂志 / 开放社区</text>
    <text x="56" y="348" fill="#F2EADB" font-family="Noto Sans CJK SC, PingFang SC, sans-serif" font-size="94" font-weight="700" letter-spacing="-5">${title}</text>
    <text x="56" y="458" fill="${accent}" font-family="Noto Sans CJK SC, PingFang SC, sans-serif" font-size="70" font-weight="700" letter-spacing="-3">${highlight}</text>
    <g transform="translate(980 230) rotate(8)">
      <rect width="128" height="128" fill="${accent}" stroke="#F2EADB" stroke-width="3" />
      <path d="M28 42h72M28 64h72M28 86h44" stroke="#101614" stroke-width="6" />
      <text x="64" y="112" text-anchor="middle" fill="#101614" font-family="IBM Plex Mono, monospace" font-size="12">FOR PLATFORMERS</text>
    </g>
    <path d="M64 528H1136" stroke="#F2EADB" stroke-width="2" />
    <text x="64" y="574" fill="#F2EADB" font-family="Noto Sans CJK SC, PingFang SC, sans-serif" font-size="20">中立 · 开放 · 协作的中文平台工程社区</text>
    <text x="1136" y="574" text-anchor="end" fill="#F2EADB" font-family="IBM Plex Mono, monospace" font-size="20">pecommunity.cn</text>
  </svg>`;
}

await mkdir('public/og', { recursive: true });
await Promise.all(cards.map(async (card) => {
  await sharp(Buffer.from(cardSvg(card))).png({ quality: 90, compressionLevel: 9 }).toFile(`public/og/${card.slug}.png`);
  console.log(`Generated public/og/${card.slug}.png`);
}));
