// Pulls the latest résumé PDF from a public Google Drive folder and writes it
// to Resume.pdf. Resolves the current file by scanning the folder (folder ID is
// stable), so it keeps working even if the file is deleted and re-uploaded.
//
// Env: DRIVE_FOLDER_ID (defaults to the configured folder)

import { writeFileSync, readFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';

const FOLDER_ID = process.env.DRIVE_FOLDER_ID || '1CJhS6A_9uiljFRg1dbK4AUHTfFiWZ2Ev';
const OUT = 'Resume.pdf';
const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36';

function unescapeDrive(s) {
  return s
    .replace(/\\x22/g, '"')
    .replace(/\\x5b/g, '[')
    .replace(/\\x5d/g, ']')
    .replace(/\\\//g, '/');
}

async function findPdf() {
  const res = await fetch(`https://drive.google.com/drive/folders/${FOLDER_ID}`, { headers: { 'user-agent': UA } });
  if (!res.ok) throw new Error(`Folder fetch failed: HTTP ${res.status}`);
  const html = unescapeDrive(await res.text());
  // Entries look like: "<id>",["<parent>"],"<name>","application/pdf"
  const re = /"([A-Za-z0-9_-]{20,})",\["[A-Za-z0-9_-]+"\],"([^"]+)","application\/pdf"/g;
  const matches = [...html.matchAll(re)].map((m) => ({ id: m[1], name: m[2] }));
  if (!matches.length) throw new Error('No PDF found in folder (is it still shared publicly?).');
  return matches.find((m) => /resume|cv/i.test(m.name)) || matches[0];
}

async function download(id) {
  const res = await fetch(`https://drive.google.com/uc?export=download&id=${id}`, {
    redirect: 'follow',
    headers: { 'user-agent': UA },
  });
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.slice(0, 5).toString() !== '%PDF-') {
    throw new Error(`Downloaded content is not a PDF (got ${buf.length} bytes; file may require confirmation).`);
  }
  return buf;
}

const sha = (b) => createHash('sha256').update(b).digest('hex');

const file = await findPdf();
console.log(`Found: ${file.name} (${file.id})`);
const buf = await download(file.id);

const prev = existsSync(OUT) ? sha(readFileSync(OUT)) : '';
if (sha(buf) === prev) {
  console.log('No change — Resume.pdf is already up to date.');
  process.exit(0);
}
writeFileSync(OUT, buf);
writeFileSync('resume-meta.json', JSON.stringify({ updatedAt: new Date().toISOString(), size: buf.length }, null, 2) + '\n');
console.log(`Updated ${OUT} (${buf.length} bytes).`);
