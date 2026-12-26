#!/usr/bin/env node
// Content-rule checks over the built static output (HANDOFF.md §6).
//
//   node scripts/check-content.mjs            # both pages
//   node scripts/check-content.mjs trader     # "/":     no crypto / virtual-asset vocabulary
//   node scripts/check-content.mjs labs       # "/labs": no third-party company names
//
// For each page it scans what that page ships: its HTML, its RSC payload and
// every JS file the HTML loads. So copy, alt text, OG tags and shipped
// comments are all covered. Exits non-zero on any hit.
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const OUT = process.env.CHECK_DIR || 'out';

const RULES = {
  trader: {
    page: 'index',
    description: 'crypto or virtual-asset vocabulary on the Trader page (/)',
    // §10: token|blockchain|onchain|crypto|virtual asset. "token" also catches tokenise/tokenisation.
    pattern: /token|blockchain|on-?chain|crypto|virtual[\s-]+assets?|web3|stablecoin|\bdefi\b|\bnft\b/gi,
    // Identifiers inside Next.js/polyfill framework code, not our content.
    allow: ['DOMTokenList', 'x-next-revalidate-tag-token', 'NEXT_CACHE_REVALIDATE_TAG_TOKEN_HEADER'],
  },
  labs: {
    page: 'labs/index',
    description: 'third-party company names on the tokenisation page (/labs)',
    // Partners, competitors, banks, chains, exchanges and research firms. Case-sensitive proper nouns.
    pattern: new RegExp(
      `\\b(${[
        // chains / networks / protocols
        'Ethereum', 'Solana', 'Polygon', 'Avalanche', 'Stellar', 'Hedera', 'Algorand', 'Arbitrum', 'Optimism',
        'Tron', 'Ripple', 'XRP', 'Bitcoin', 'Cardano', 'Tezos', 'Polkadot', 'Cosmos', 'Chainlink', 'Hyperledger',
        'Canton', 'Celo', 'Starknet', 'zkSync', 'Aptos',
        // stablecoins / issuers / tokenisation platforms
        'Circle', 'Tether', 'USDC', 'USDT', 'Paxos', 'Securitize', 'Ondo', 'Superstate', 'Centrifuge', 'Maple',
        'Tokeny', 'Libre', 'Backed', 'Figure', 'BUIDL', 'Fireblocks', 'Anchorage', 'Copper', 'Taurus',
        // asset managers / banks
        'BlackRock', 'Franklin', 'Templeton', 'Fidelity', 'Vanguard', 'Invesco', 'WisdomTree', 'Hamilton Lane',
        'Apollo', 'KKR', 'JPMorgan', 'J\\.P\\. Morgan', 'Kinexys', 'Onyx', 'Goldman', 'HSBC', 'Citi', 'Citigroup',
        'Barclays', 'UBS', 'Standard Chartered', 'Absa', 'Stanbic', 'Equity Bank', 'KCB', 'NCBA', 'Co-op Bank',
        'Safaricom', 'M-PESA', 'Visa', 'Mastercard', 'Britam', 'CIC', 'Sanlam', 'Old Mutual', 'Cytonn',
        // exchanges / venues
        'Binance', 'Coinbase', 'Kraken', 'OKX', 'Bybit', 'Gemini', 'Bitstamp', 'Nasdaq', 'NYSE', 'LSE', 'NSE',
        'JSE', 'Nairobi Securities Exchange',
        // research / consulting
        'McKinsey', 'BCG', 'Boston Consulting', 'Bain', 'Deloitte', 'PwC', 'KPMG', 'EY', 'Ernst', 'Accenture',
        'Calastone', 'Broadridge', 'Moody', 'S&P', 'Roland Berger', 'Oliver Wyman', 'Bernstein', 'Citi GPS',
      ].join('|')})\\b`,
      'g',
    ),
    allow: [],
  },
};

/** The files a page ships: HTML, RSC payload, and every script the HTML references. */
function pageFiles(page) {
  const html = join(OUT, `${page}.html`);
  if (!existsSync(html)) {
    console.error(`✖ ${html} not found. Run \`pnpm build\` first.`);
    process.exit(2);
  }
  const files = new Set([html]);
  const rsc = join(OUT, `${page}.txt`);
  if (existsSync(rsc)) files.add(rsc);
  for (const m of readFileSync(html, 'utf8').matchAll(/"(\/_next\/static\/[^"]+\.js)"/g)) {
    files.add(join(OUT, m[1]));
  }
  return [...files];
}

function check(name) {
  const rule = RULES[name];
  const files = pageFiles(rule.page);
  const hits = [];
  for (const file of files) {
    let text = readFileSync(file, 'utf8');
    for (const a of rule.allow) text = text.split(a).join(' '.repeat(a.length));
    for (const m of text.matchAll(rule.pattern)) {
      const s = Math.max(0, m.index - 40);
      hits.push({ file, match: m[0], context: text.slice(s, m.index + m[0].length + 40) });
    }
  }
  if (hits.length) {
    console.error(`✖ Found ${hits.length} instance(s) of ${rule.description}:\n`);
    for (const h of hits) console.error(`  ${h.file}: "${h.match}"\n    …${h.context.replace(/\s+/g, ' ')}…\n`);
    return false;
  }
  console.log(`✔ No ${rule.description} (${files.length} files scanned).`);
  return true;
}

const targets = process.argv[2] ? [process.argv[2]] : Object.keys(RULES);
for (const t of targets) {
  if (!RULES[t]) {
    console.error(`usage: check-content.mjs [${Object.keys(RULES).join('|')}]`);
    process.exit(2);
  }
}
const ok = targets.map(check).every(Boolean);
process.exit(ok ? 0 : 1);
