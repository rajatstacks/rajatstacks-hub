import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const errors = [];
const warnings = [];

function checkExists(rel) {
  const full = path.join(ROOT, rel);
  if (!fs.existsSync(full)) {
    errors.push(`Missing required file: ${rel}`);
    return null;
  }
  return full;
}

const htmlPath = checkExists('index.html');
const cssPath = checkExists('styles.css');
const cfgPath = checkExists('config.js');
const dataPath = checkExists('data.js');
const appPath = checkExists('app.js');

if (errors.length === 0) {
  const html = fs.readFileSync(htmlPath, 'utf8');
  for (const scriptTag of ['config.js', 'data.js', 'app.js']) {
    if (!html.includes(scriptTag)) {
      errors.push(`index.html does not reference ${scriptTag}`);
    }
  }

  const sandbox = {};
  vm.createContext(sandbox);
  try {
    vm.runInContext(
      `${fs.readFileSync(cfgPath, 'utf8')}\nthis.HUB_CONFIG = HUB_CONFIG;`,
      sandbox,
      { filename: 'config.js' },
    );
  } catch (err) {
    errors.push(`config.js runtime/syntax error: ${err.message}`);
  }

  try {
    vm.runInContext(
      `${fs.readFileSync(dataPath, 'utf8')}\nthis.SEASONS = SEASONS; this.PATTERN_TIERS = PATTERN_TIERS; this.EPISODES = EPISODES;`,
      sandbox,
      { filename: 'data.js' },
    );
  } catch (err) {
    errors.push(`data.js runtime/syntax error: ${err.message}`);
  }

  const episodes = sandbox.EPISODES || [];
  const tiers = sandbox.PATTERN_TIERS || [];
  const seasons = sandbox.SEASONS || [];
  const validSeries = new Set(seasons.map((s) => s.id));

  const seenIds = new Set();
  const seenKeywords = new Set();

  for (const ep of episodes) {
    if (!ep.id) errors.push('Episode missing id');
    if (seenIds.has(ep.id)) errors.push(`Duplicate episode id: ${ep.id}`);
    seenIds.add(ep.id);

    if (!ep.dmKeyword) {
      warnings.push(`${ep.id}: missing dmKeyword`);
    } else if (seenKeywords.has(ep.dmKeyword)) {
      errors.push(`Duplicate dmKeyword "${ep.dmKeyword}" on ${ep.id}`);
    } else {
      seenKeywords.add(ep.dmKeyword);
    }

    if (ep.series && !validSeries.has(ep.series)) {
      errors.push(`${ep.id}: unknown series "${ep.series}"`);
    }

    if (ep.cheatSheetImg) {
      const imgRel = ep.cheatSheetImg.replace(/^\.\//, '');
      if (!fs.existsSync(path.join(ROOT, imgRel))) {
        errors.push(`${ep.id}: missing cheatSheetImg at ${ep.cheatSheetImg}`);
      }
    } else {
      warnings.push(`${ep.id}: no cheatSheetImg`);
    }
  }

  for (const tier of tiers) {
    for (const pat of tier.patterns || []) {
      for (const prob of pat.problems || []) {
        if (prob.reelDay) {
          const num = prob.reelDay.split(' ')[1];
          const targetId = `day-${num}`;
          if (!seenIds.has(targetId)) {
            errors.push(`Tracker problem ${prob.id} links to missing episode "${targetId}"`);
          }
        }
      }
    }
  }

  if (fs.existsSync(appPath) && fs.existsSync(cssPath)) {
    console.log(
      `Checked ${episodes.length} episodes, ${tiers.flatMap((t) => t.patterns).length} patterns, ${seasons.length} seasons.`,
    );
  }
}

if (warnings.length > 0) {
  console.log('Warnings:');
  warnings.forEach((w) => console.log(`  - ${w}`));
}
if (errors.length > 0) {
  console.error('FAILED validation:');
  errors.forEach((e) => console.error(`  x ${e}`));
  process.exit(1);
}
console.log('PASSED: rajatstacks-hub is clean and ready to deploy.');
