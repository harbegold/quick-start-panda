#!/usr/bin/env node

import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { createRequire } from 'node:module';
import chalk from 'chalk';
import boxen from 'boxen';
import { Command } from 'commander';

const __dirname = dirname(fileURLToPath(import.meta.url));
const pkg = JSON.parse(readFileSync(join(__dirname, 'package.json'), 'utf-8'));
const quotes = JSON.parse(readFileSync(join(__dirname, 'quotes.json'), 'utf-8'));

const CATEGORIES = ['hustle', 'calm', 'wisdom', 'funny'];

function djb2(str) {
  let hash = 5381;
  for (const char of str) {
    hash = (hash * 33 + char.charCodeAt(0)) >>> 0;
  }
  return hash;
}

function getDateString() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

const program = new Command();

program
  .name('motivate-cli')
  .description('Print a random motivational quote')
  .version(pkg.version)
  .option('-c, --category <category>', 'filter by category (hustle, calm, wisdom, funny)')
  .option('-d, --daily', 'get the same quote all day (seeded by date)')
  .action((options) => {
    let pool = quotes;

    if (options.category) {
      const cat = options.category.toLowerCase();
      if (!CATEGORIES.includes(cat)) {
        console.error(`Unknown category '${cat}'. Available: ${CATEGORIES.join(', ')}`);
        process.exit(1);
      }
      pool = quotes.filter((q) => q.category === cat);
    }

    let index;
    if (options.daily) {
      const dateStr = getDateString();
      index = djb2(dateStr) % pool.length;
    } else {
      index = Math.floor(Math.random() * pool.length);
    }

    const quote = pool[index];

    const content = [
      chalk.cyan(`"${quote.text}"`),
      chalk.dim(`— ${quote.author}`),
      chalk.dim.italic(`(${quote.category})`),
    ].join('\n');

    const box = boxen(content, {
      borderStyle: 'round',
      padding: 1,
      borderColor: 'cyan',
    });

    console.log(box);
  });

program.parse();
