import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { inflateRawSync } from 'node:zlib';

const root = new URL('../', import.meta.url);
const source = JSON.parse(readFileSync(new URL('manifest.json', root), 'utf8'));

/** Reads the local file headers, which is all the packager's zips need. */
function unzip(buf) {
  const entries = new Map();
  let at = 0;
  while (buf.readUInt32LE(at) === 0x04034b50) {
    const method = buf.readUInt16LE(at + 8);
    const size = buf.readUInt32LE(at + 18);
    const nameLength = buf.readUInt16LE(at + 26);
    const start = at + 30 + nameLength + buf.readUInt16LE(at + 28);
    const body = buf.subarray(start, start + size);
    const name = buf.toString('utf8', at + 30, at + 30 + nameLength);
    entries.set(name, method === 8 ? inflateRawSync(body) : body);
    at = start + size;
  }
  return entries;
}

execFileSync(process.execPath, [fileURLToPath(new URL('tools/package.mjs', root))]);
const open = (target) =>
  unzip(readFileSync(new URL(`dist/tab-marshal-${source.version}-${target}.zip`, root)));
const manifestOf = (zip) => JSON.parse(zip.get('manifest.json').toString('utf8'));

test('the Chromium zip drops background.scripts, which Edge rejects', () => {
  const { scripts, ...background } = source.background;
  assert.deepEqual(manifestOf(open('chromium')), { ...source, background });
});

test('the Firefox zip carries the manifest exactly as committed', () => {
  assert.deepEqual(
    open('firefox').get('manifest.json'),
    readFileSync(new URL('manifest.json', root)),
  );
});

test('the two zips differ only in the manifest', () => {
  const chromium = open('chromium');
  const firefox = open('firefox');
  assert.deepEqual([...chromium.keys()], [...firefox.keys()]);
  for (const [name, body] of chromium) {
    if (name !== 'manifest.json') assert.deepEqual(body, firefox.get(name), name);
  }
});
