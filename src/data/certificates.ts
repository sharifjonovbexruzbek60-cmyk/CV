export type CertificateCategory = 'all' | 'offensive' | 'networking' | 'analysis' | 'fundamentals';
export type CertificateSortOrder = 'newest' | 'oldest' | 'title';

export interface CyberBilimCertificate {
  id: string;
  courseTitleUz: string;
  courseTitleEn: string;
  recipient: string;
  date: string;
  isoDate: string;
  instructor: string;
  certificateId: string;
  platform: string;
  accountHandle: string;
  category: Exclude<CertificateCategory, 'all'>;
  categoryLabelUz: string;
  categoryLabelEn: string;
  summaryUz: string;
  summaryEn: string;
  pdfUrl: string;
  downloadFilename: string;
}

export const CYBERBILIM_ACCOUNT = {
  platform: 'CyberBilim',
  platformSubtitle: "CyberBilim • O'quv platforma",
  handle: 'i0nits',
  recipientName: 'BEHRUZBEK SHARIFJONOV',
  totalCertificates: 4,
} as const;

export const CERTIFICATES_DATA: CyberBilimCertificate[] = [
  {
    id: 'cb-axloqiy-xakerlik',
    courseTitleUz: 'Axloqiy xakerlik',
    courseTitleEn: 'Ethical Hacking (Axloqiy xakerlik)',
    recipient: 'BEHRUZBEK SHARIFJONOV',
    date: '05.12.2026',
    isoDate: '2026-12-05',
    instructor: 'Saidasror Gulamov',
    certificateId: 'CB-2026-1BB05CBFB4D592AD',
    platform: "CyberBilim • O'quv platforma",
    accountHandle: 'i0nits',
    category: 'offensive',
    categoryLabelUz: 'Axloqiy Xakerlik',
    categoryLabelEn: 'Ethical Hacking',
    summaryUz:
      'Axloqiy xakerlik bosqichlari, zaifliklarni aniqlash metodologiyasi va ruxsat berilgan doirada xavfsizlik tekshiruvi.',
    summaryEn:
      'Ethical hacking workflow, vulnerability discovery methodology, and authorized security testing fundamentals.',
    pdfUrl: '/assets/aistudio/Certificate-cmqxu613c0009n09h4s19dyzj__1__a65875ce.pdf',
    downloadFilename: 'CyberBilim-Axloqiy-xakerlik-CB-2026-1BB05CBFB4D592AD.pdf',
  },
  {
    id: 'cb-kompyuter-tarmoqlari',
    courseTitleUz: 'Kompyuter tarmoqlari',
    courseTitleEn: 'Computer Networks (Kompyuter tarmoqlari)',
    recipient: 'BEHRUZBEK SHARIFJONOV',
    date: '04.12.2026',
    isoDate: '2026-12-04',
    instructor: 'Doston Abduvoxidov',
    certificateId: 'CB-2026-6F419D6F75A0E8C2',
    platform: "CyberBilim • O'quv platforma",
    accountHandle: 'i0nits',
    category: 'networking',
    categoryLabelUz: 'Kompyuter Tarmoqlari',
    categoryLabelEn: 'Networking',
    summaryUz:
      'Tarmoq arxitekturasi, TCP/IP protokollari, marshrutlash va paketlar harakati asoslari.',
    summaryEn:
      'Network architecture, TCP/IP protocol suite, routing fundamentals, and packet flow analysis.',
    pdfUrl: '/assets/aistudio/Certificate-cmrlnx7zd001epj01xkuimzdc_735208d3.pdf',
    downloadFilename: 'CyberBilim-Kompyuter-tarmoqlari-CB-2026-6F419D6F75A0E8C2.pdf',
  },
  {
    id: 'cb-kiberxavfsizlik-asoslari',
    courseTitleUz: 'Davlat fuqarolik xizmatchilari uchun "Kiberxavfsizlik asoslari" bo‘yicha o‘quv-seminar kursi',
    courseTitleEn: 'Cybersecurity Fundamentals Seminar (Kiberxavfsizlik asoslari)',
    recipient: 'BEHRUZBEK SHARIFJONOV',
    date: '04.12.2026',
    isoDate: '2026-12-04',
    instructor: 'Amir Yuldashev',
    certificateId: 'CB-2026-2AF9028007748C09',
    platform: "CyberBilim • O'quv platforma",
    accountHandle: 'i0nits',
    category: 'fundamentals',
    categoryLabelUz: 'Kiberxavfsizlik Asoslari',
    categoryLabelEn: 'Security Fundamentals',
    summaryUz:
      'Axborot xavfsizligi madaniyati, kiber tahdidlardan himoyalanish va xavfsiz ishlash qoidalari.',
    summaryEn:
      'Information security awareness, cyber threat hygiene, and foundational defense practices.',
    pdfUrl: '/assets/aistudio/Certificate-cmrxe2xje000epa013jw0trpx_3e51e75c.pdf',
    downloadFilename: 'CyberBilim-Kiberxavfsizlik-asoslari-CB-2026-2AF9028007748C09.pdf',
  },
  {
    id: 'cb-zararli-dasturlar-tahlili',
    courseTitleUz: 'Zararli dasturlarni tahlil qilish asoslari',
    courseTitleEn: 'Malware Analysis Fundamentals (Zararli dasturlar tahlili)',
    recipient: 'BEHRUZBEK SHARIFJONOV',
    date: '24.11.2026',
    isoDate: '2026-11-24',
    instructor: 'Saidasror Gulamov',
    certificateId: 'CB-2026-D050EA5638A8E043',
    platform: "CyberBilim • O'quv platforma",
    accountHandle: 'i0nits',
    category: 'analysis',
    categoryLabelUz: 'Zararli Dasturlar Tahlili',
    categoryLabelEn: 'Malware Analysis',
    summaryUz:
      'Zararli dasturlarning tuzilishi, xavfsiz muhitda statik va boshlang‘ich dinamik tahlil asoslari.',
    summaryEn:
      'Foundations of malware structure, safe sandbox inspection, and introductory static/dynamic analysis.',
    pdfUrl: '/assets/aistudio/Certificate-cmtjv8iyz0001mpmdiwrd8pix_85d6e2d9.pdf',
    downloadFilename: 'CyberBilim-Zararli-dasturlar-tahlili-CB-2026-D050EA5638A8E043.pdf',
  },
];

export function filterCertificates(
  certificates: CyberBilimCertificate[],
  category: CertificateCategory,
  searchQuery: string
): CyberBilimCertificate[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return certificates.filter((cert) => {
    const matchesCategory = category === 'all' || cert.category === category;
    if (!matchesCategory) return false;

    if (!normalizedQuery) return true;

    const searchable = [
      cert.courseTitleUz,
      cert.courseTitleEn,
      cert.instructor,
      cert.certificateId,
      cert.date,
      cert.categoryLabelUz,
      cert.categoryLabelEn,
    ]
      .join(' ')
      .toLowerCase();

    return searchable.includes(normalizedQuery);
  });
}

export function sortCertificates(
  certificates: CyberBilimCertificate[],
  sortOrder: CertificateSortOrder
): CyberBilimCertificate[] {
  const copy = [...certificates];

  if (sortOrder === 'oldest') {
    return copy.sort((a, b) => a.isoDate.localeCompare(b.isoDate));
  }
  if (sortOrder === 'title') {
    return copy.sort((a, b) => a.courseTitleUz.localeCompare(b.courseTitleUz));
  }
  return copy.sort((a, b) => b.isoDate.localeCompare(a.isoDate));
}

export function getCertificateById(
  certificates: CyberBilimCertificate[],
  id: string
): CyberBilimCertificate | undefined {
  return certificates.find((cert) => cert.id === id);
}

export function getAdjacentCertificate(
  certificates: CyberBilimCertificate[],
  currentId: string,
  direction: 'prev' | 'next'
): CyberBilimCertificate | null {
  if (certificates.length === 0) return null;
  const idx = certificates.findIndex((c) => c.id === currentId);
  if (idx === -1) return certificates[0];

  if (direction === 'next') {
    return certificates[(idx + 1) % certificates.length];
  }
  return certificates[(idx - 1 + certificates.length) % certificates.length];
}
