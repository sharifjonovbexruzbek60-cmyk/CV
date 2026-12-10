import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  CYBERBILIM_ACCOUNT,
  CERTIFICATES_DATA,
  filterCertificates,
  sortCertificates,
  getCertificateById,
  getAdjacentCertificate,
} from './certificates.ts';

test('CyberBilim account metadata matches i0nits and 4 certificates', () => {
  assert.equal(CYBERBILIM_ACCOUNT.platform, 'CyberBilim');
  assert.equal(CYBERBILIM_ACCOUNT.handle, 'i0nits');
  assert.equal(CYBERBILIM_ACCOUNT.recipientName, 'BEHRUZBEK SHARIFJONOV');
  assert.equal(CERTIFICATES_DATA.length, 4);
  assert.equal(CYBERBILIM_ACCOUNT.totalCertificates, CERTIFICATES_DATA.length);
});

test('All 4 CyberBilim certificates have unique IDs and existing local PDF files', () => {
  const ids = new Set(CERTIFICATES_DATA.map((c) => c.certificateId));
  assert.equal(ids.size, 4);

  const expectedIds = [
    'CB-2026-1BB05CBFB4D592AD',
    'CB-2026-6F419D6F75A0E8C2',
    'CB-2026-2AF9028007748C09',
    'CB-2026-D050EA5638A8E043',
  ];

  for (const expectedId of expectedIds) {
    assert.ok(ids.has(expectedId), `Missing expected certificate ID: ${expectedId}`);
  }

  for (const cert of CERTIFICATES_DATA) {
    assert.equal(cert.accountHandle, 'i0nits');
    assert.equal(cert.recipient, 'BEHRUZBEK SHARIFJONOV');
    assert.ok(cert.pdfUrl.startsWith('/assets/aistudio/'));
    const diskPath = path.join(process.cwd(), 'public', cert.pdfUrl);
    assert.ok(fs.existsSync(diskPath), `PDF file missing on disk: ${diskPath}`);
  }
});

test('filterCertificates filters by category and search query across instructor, title, and ID', () => {
  assert.equal(filterCertificates(CERTIFICATES_DATA, 'all', '').length, 4);
  assert.equal(filterCertificates(CERTIFICATES_DATA, 'networking', '').length, 1);
  assert.equal(filterCertificates(CERTIFICATES_DATA, 'offensive', '').length, 1);
  assert.equal(filterCertificates(CERTIFICATES_DATA, 'analysis', '').length, 1);
  assert.equal(filterCertificates(CERTIFICATES_DATA, 'fundamentals', '').length, 1);

  const saidasrorCerts = filterCertificates(CERTIFICATES_DATA, 'all', 'Saidasror');
  assert.equal(saidasrorCerts.length, 2);

  const byId = filterCertificates(CERTIFICATES_DATA, 'all', '6F419D6F75A0E8C2');
  assert.equal(byId.length, 1);
  assert.equal(byId[0].courseTitleUz, 'Kompyuter tarmoqlari');

  const emptyResult = filterCertificates(CERTIFICATES_DATA, 'networking', 'Saidasror');
  assert.equal(emptyResult.length, 0);
});

test('sortCertificates orders by newest, oldest, and title without mutating source', () => {
  const originalFirstId = CERTIFICATES_DATA[0].id;

  const oldestFirst = sortCertificates(CERTIFICATES_DATA, 'oldest');
  assert.equal(oldestFirst[0].date, '24.11.2026');
  assert.equal(oldestFirst[oldestFirst.length - 1].date, '05.12.2026');

  const newestFirst = sortCertificates(CERTIFICATES_DATA, 'newest');
  assert.equal(newestFirst[0].date, '05.12.2026');
  assert.equal(newestFirst[newestFirst.length - 1].date, '24.11.2026');

  const byTitle = sortCertificates(CERTIFICATES_DATA, 'title');
  assert.equal(byTitle[0].courseTitleUz, 'Axloqiy xakerlik');

  assert.equal(CERTIFICATES_DATA[0].id, originalFirstId);
});

test('getCertificateById and getAdjacentCertificate navigate wraps cleanly', () => {
  const first = getCertificateById(CERTIFICATES_DATA, 'cb-axloqiy-xakerlik');
  assert.ok(first);
  assert.equal(first.instructor, 'Saidasror Gulamov');

  const next = getAdjacentCertificate(CERTIFICATES_DATA, 'cb-axloqiy-xakerlik', 'next');
  assert.equal(next?.id, CERTIFICATES_DATA[1].id);

  const prev = getAdjacentCertificate(CERTIFICATES_DATA, 'cb-axloqiy-xakerlik', 'prev');
  assert.equal(prev?.id, CERTIFICATES_DATA[CERTIFICATES_DATA.length - 1].id);
});
