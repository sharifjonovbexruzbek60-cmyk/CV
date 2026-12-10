import React, { useState, useEffect, useMemo } from 'react';
import { createPortal } from 'react-dom';
import {
  Award,
  Check,
  Copy,
  Download,
  Eye,
  Search,
  X,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  FileText,
} from 'lucide-react';
import {
  CYBERBILIM_ACCOUNT,
  CERTIFICATES_DATA,
  CertificateCategory,
  CertificateSortOrder,
  CyberBilimCertificate,
  filterCertificates,
  sortCertificates,
  getAdjacentCertificate,
} from '../data/certificates';

interface CertificatesSectionProps {
  lang: 'en' | 'uz';
}

export const CertificatesSection: React.FC<CertificatesSectionProps> = ({ lang }) => {
  const [selectedCategory, setSelectedCategory] = useState<CertificateCategory>('all');
  const [sortOrder, setSortOrder] = useState<CertificateSortOrder>('newest');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [activeCert, setActiveCert] = useState<CyberBilimCertificate | null>(null);
  const [modalViewMode, setModalViewMode] = useState<'card' | 'pdf'>('card');

  const visibleCertificates = useMemo(() => {
    const filtered = filterCertificates(CERTIFICATES_DATA, selectedCategory, searchQuery);
    return sortCertificates(filtered, sortOrder);
  }, [selectedCategory, searchQuery, sortOrder]);

  useEffect(() => {
    if (!activeCert) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveCert(null);
      } else if (event.key === 'ArrowRight') {
        const next = getAdjacentCertificate(CERTIFICATES_DATA, activeCert.id, 'next');
        if (next) setActiveCert(next);
      } else if (event.key === 'ArrowLeft') {
        const prev = getAdjacentCertificate(CERTIFICATES_DATA, activeCert.id, 'prev');
        if (prev) setActiveCert(prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeCert]);

  const openModal = (cert: CyberBilimCertificate) => {
    setModalViewMode('card');
    setActiveCert(cert);
  };

  const handleCopy = (value: string, key: string) => {
    navigator.clipboard.writeText(value);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const categories: { id: CertificateCategory; labelUz: string; labelEn: string }[] = [
    { id: 'all', labelUz: 'Barchasi', labelEn: 'All' },
    { id: 'offensive', labelUz: 'Axloqiy xakerlik', labelEn: 'Ethical Hacking' },
    { id: 'networking', labelUz: 'Tarmoqlar', labelEn: 'Networking' },
    { id: 'analysis', labelUz: 'Zararli dasturlar', labelEn: 'Malware Analysis' },
    { id: 'fundamentals', labelUz: 'Asoslar', labelEn: 'Fundamentals' },
  ];

  return (
    <section id="certificates" className="py-12 border-t border-slate-800/80 bg-slate-950/50 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header + CyberBilim Account Overview */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 mb-2">
              <Award className="w-3.5 h-3.5" />
              <span>{CYBERBILIM_ACCOUNT.platformSubtitle}</span>
              <span aria-hidden="true" className="text-slate-600">/</span>
              <span className="text-cyan-400">@{CYBERBILIM_ACCOUNT.handle}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold font-display text-white">
              {lang === 'en'
                ? 'CyberBilim Certificates & Profile'
                : 'CyberBilim Sertifikatlari va Profil'}
            </h2>
            <p className="text-sm text-slate-400 max-w-2xl mt-1">
              {lang === 'en'
                ? 'Verified course certificates earned on CyberBilim under account i0nits. Inspect full credentials or download the official PDF files.'
                : 'CyberBilim o‘quv platformasidagi i0nits akkaunti orqali olingan rasmiy sertifikatlar. Har bir hujjatni shu yerda ko‘rish va asl PDF faylini yuklab olish mumkin.'}
            </p>
          </div>

          {/* CyberBilim Account Card */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 sm:px-5 flex flex-wrap items-center gap-5 shrink-0">
            <div>
              <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                {lang === 'en' ? 'CyberBilim Account' : 'CyberBilim Akkaunti'}
              </div>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-lg font-bold font-mono text-emerald-400">
                  {CYBERBILIM_ACCOUNT.handle}
                </span>
                <button
                  type="button"
                  onClick={() => handleCopy(CYBERBILIM_ACCOUNT.handle, 'account-handle')}
                  className="p-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
                  aria-label={lang === 'en' ? 'Copy CyberBilim handle i0nits' : 'i0nits akkaunt nomini nusxalash'}
                  title={lang === 'en' ? 'Copy handle' : 'Nusxalash'}
                >
                  {copiedKey === 'account-handle' ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
            </div>

            <div className="h-9 w-px bg-slate-800 hidden sm:block" aria-hidden="true" />

            <div>
              <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                {lang === 'en' ? 'Completed' : 'Yakunlangan'}
              </div>
              <div className="text-lg font-bold font-mono text-white tabular-nums mt-0.5">
                {CERTIFICATES_DATA.length} {lang === 'en' ? 'Certificates' : 'Sertifikat'}
              </div>
            </div>
          </div>
        </div>

        {/* Filter & Search Bar */}
        <div className="mb-6 flex flex-col md:flex-row md:items-center justify-between gap-3 bg-slate-900/60 border border-slate-800 rounded-xl p-3">
          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label={lang === 'en' ? 'Certificate category filter' : 'Sertifikat toifalari'}>
            {categories.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-colors ${
                    active
                      ? 'bg-emerald-500 text-slate-950 font-bold'
                      : 'bg-slate-950 text-slate-300 hover:text-white border border-slate-800 hover:border-slate-700'
                  }`}
                >
                  {lang === 'en' ? cat.labelEn : cat.labelUz}
                </button>
              );
            })}
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={lang === 'en' ? 'Search course, ID, instructor...' : 'Kurs, ID yoki o‘qituvchi...'}
                aria-label={lang === 'en' ? 'Search CyberBilim certificates' : 'CyberBilim sertifikatlarini qidirish'}
                className="w-full sm:w-56 pl-8 pr-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-emerald-500 font-mono"
              />
            </div>

            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value as CertificateSortOrder)}
              aria-label={lang === 'en' ? 'Sort certificates' : 'Sertifikatlarni saralash'}
              className="px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-200 font-mono focus:outline-none focus:border-emerald-500"
            >
              <option value="newest">{lang === 'en' ? 'Newest first' : 'Eng yangilari'}</option>
              <option value="oldest">{lang === 'en' ? 'Oldest first' : 'Eng eskilari'}</option>
              <option value="title">{lang === 'en' ? 'Title (A–Z)' : 'Nomi bo‘yicha'}</option>
            </select>
          </div>
        </div>

        {/* Certificates Grid */}
        {visibleCertificates.length === 0 ? (
          <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-8 text-center">
            <p className="text-sm text-slate-300 font-mono">
              {lang === 'en'
                ? 'No certificates match your current filter.'
                : 'Qidiruv bo‘yicha mos sertifikat topilmadi.'}
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('all');
                setSearchQuery('');
              }}
              className="mt-3 px-4 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-mono text-emerald-400 transition-colors"
            >
              {lang === 'en' ? 'Reset filters' : 'Filtrni tozalash'}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {visibleCertificates.map((cert) => (
              <article
                key={cert.id}
                className="bg-slate-900/80 border border-slate-800 hover:border-slate-700 rounded-2xl p-5 sm:p-6 flex flex-col justify-between transition-colors shadow-lg"
              >
                <div>
                  {/* Top Metadata Line (Zero-Pill Rule: Typographic separators) */}
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-slate-400 mb-3">
                    <div className="flex items-center gap-2">
                      <span className="text-emerald-400 font-semibold">
                        {lang === 'en' ? cert.categoryLabelEn : cert.categoryLabelUz}
                      </span>
                      <span aria-hidden="true" className="text-slate-600">·</span>
                      <span className="tabular-nums text-slate-300">{cert.date}</span>
                    </div>
                    <span className="text-cyan-400">@{cert.accountHandle}</span>
                  </div>

                  {/* Course Title */}
                  <h3 className="text-base sm:text-lg font-bold font-display text-white leading-snug mb-2">
                    {lang === 'en' ? cert.courseTitleEn : cert.courseTitleUz}
                  </h3>

                  {/* Concise Summary */}
                  <p className="text-xs text-slate-300 leading-relaxed mb-4">
                    {lang === 'en' ? cert.summaryEn : cert.summaryUz}
                  </p>
                </div>

                {/* Credential Metadata & Actions */}
                <div className="pt-4 border-t border-slate-800/80 space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono">
                    <div className="bg-slate-950 border border-slate-800/80 rounded-lg px-3 py-2">
                      <span className="block text-[10px] uppercase text-slate-500">
                        {lang === 'en' ? 'Instructor' : 'O‘qituvchi'}
                      </span>
                      <span className="text-slate-200 font-medium">{cert.instructor}</span>
                    </div>

                    <div className="bg-slate-950 border border-slate-800/80 rounded-lg px-3 py-2 flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <span className="block text-[10px] uppercase text-slate-500">
                          {lang === 'en' ? 'Certificate ID' : 'Sertifikat ID'}
                        </span>
                        <span className="text-slate-200 tabular-nums text-[11px] truncate block">
                          {cert.certificateId}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopy(cert.certificateId, cert.id)}
                        className="p-1.5 rounded bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white transition-colors shrink-0"
                        aria-label={
                          lang === 'en'
                            ? `Copy certificate ID ${cert.certificateId}`
                            : `${cert.certificateId} sertifikat ID sini nusxalash`
                        }
                        title={lang === 'en' ? 'Copy ID' : 'ID ni nusxalash'}
                      >
                        {copiedKey === cert.id ? (
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Interactive Preview & Download Controls */}
                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => openModal(cert)}
                      className="flex-1 min-w-[150px] flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs transition-colors"
                      aria-label={
                        lang === 'en'
                          ? `Preview ${cert.courseTitleEn} certificate`
                          : `${cert.courseTitleUz} sertifikatini ko'rish`
                      }
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>{lang === 'en' ? 'View Certificate' : 'Sertifikatni ko‘rish'}</span>
                    </button>

                    <a
                      href={cert.pdfUrl}
                      download={cert.downloadFilename}
                      className="flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-700 text-slate-200 hover:text-white font-mono text-xs transition-colors"
                      aria-label={
                        lang === 'en'
                          ? `Download ${cert.courseTitleEn} PDF`
                          : `${cert.courseTitleUz} PDF faylini yuklab olish`
                      }
                    >
                      <Download className="w-3.5 h-3.5 text-cyan-400" />
                      <span>{lang === 'en' ? 'Download PDF' : 'Yuklab olish'}</span>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Portal Fullscreen Certificate Preview Modal */}
      {activeCert &&
        createPortal(
          <div
            className="fixed inset-0 z-[100] bg-slate-950/90 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-modal-title"
            onClick={(e) => {
              if (e.target === e.currentTarget) setActiveCert(null);
            }}
          >
            <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-4xl max-h-[92vh] flex flex-col overflow-hidden shadow-2xl">
              {/* Modal Header */}
              <div className="px-4 sm:px-6 py-3.5 border-b border-slate-800 flex items-center justify-between gap-4 bg-slate-950">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-slate-400">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>{activeCert.platform}</span>
                    <span aria-hidden="true" className="text-slate-600">·</span>
                    <span className="text-cyan-400">@{activeCert.accountHandle}</span>
                    <span aria-hidden="true" className="text-slate-600">·</span>
                    <span className="tabular-nums">{activeCert.date}</span>
                  </div>
                  <h3
                    id="cert-modal-title"
                    className="text-sm sm:text-base font-bold font-display text-white truncate mt-0.5"
                  >
                    {lang === 'en' ? activeCert.courseTitleEn : activeCert.courseTitleUz}
                  </h3>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      const prev = getAdjacentCertificate(CERTIFICATES_DATA, activeCert.id, 'prev');
                      if (prev) setActiveCert(prev);
                    }}
                    className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 hover:text-white transition-colors"
                    aria-label={lang === 'en' ? 'Previous certificate' : 'Oldingi sertifikat'}
                    title={lang === 'en' ? 'Previous' : 'Oldingi'}
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const next = getAdjacentCertificate(CERTIFICATES_DATA, activeCert.id, 'next');
                      if (next) setActiveCert(next);
                    }}
                    className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 hover:text-white transition-colors"
                    aria-label={lang === 'en' ? 'Next certificate' : 'Keyingi sertifikat'}
                    title={lang === 'en' ? 'Next' : 'Keyingi'}
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>

                  <a
                    href={activeCert.pdfUrl}
                    download={activeCert.downloadFilename}
                    className="hidden sm:flex items-center gap-1.5 px-3 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>{lang === 'en' ? 'Download PDF' : 'Yuklab olish'}</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setActiveCert(null)}
                    className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white transition-colors"
                    aria-label={lang === 'en' ? 'Close certificate preview' : 'Sertifikat oynasini yopish'}
                    title="ESC"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* View Mode Switch */}
              <div className="px-4 sm:px-6 py-2 bg-slate-900 border-b border-slate-800 flex items-center justify-between gap-2 text-xs font-mono">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setModalViewMode('card')}
                    className={`px-3 py-1 rounded-md transition-colors ${
                      modalViewMode === 'card'
                        ? 'bg-emerald-500 text-slate-950 font-bold'
                        : 'bg-slate-950 text-slate-300 hover:text-white border border-slate-800'
                    }`}
                  >
                    {lang === 'en' ? 'Credential Preview' : 'Sertifikat Ko‘rinishi'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setModalViewMode('pdf')}
                    className={`px-3 py-1 rounded-md transition-colors ${
                      modalViewMode === 'pdf'
                        ? 'bg-emerald-500 text-slate-950 font-bold'
                        : 'bg-slate-950 text-slate-300 hover:text-white border border-slate-800'
                    }`}
                  >
                    {lang === 'en' ? 'Embedded PDF' : 'PDF Fayl'}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => handleCopy(activeCert.certificateId, 'modal-id')}
                  className="flex items-center gap-1.5 text-[11px] text-slate-300 hover:text-emerald-400 transition-colors"
                >
                  {copiedKey === 'modal-id' ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  <span className="tabular-nums">{activeCert.certificateId}</span>
                </button>
              </div>

              {/* Modal Body */}
              <div className="flex-1 overflow-y-auto p-4 sm:p-8 bg-slate-950 flex items-center justify-center">
                {modalViewMode === 'card' ? (
                  <div className="w-full max-w-3xl bg-white text-slate-900 rounded-xl border-2 border-slate-300 shadow-2xl p-6 sm:p-10 relative overflow-hidden">
                    <div className="border border-slate-200 rounded-lg p-5 sm:p-8 space-y-6">
                      {/* Certificate Top Branding */}
                      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
                        <div>
                          <div className="text-lg font-extrabold font-display tracking-tight text-slate-900">
                            CyberBilim
                          </div>
                          <div className="text-xs font-mono text-slate-500">
                            O&apos;quv platforma · @{activeCert.accountHandle}
                          </div>
                        </div>

                        <div className="text-right font-mono text-xs text-slate-600">
                          <div className="uppercase tracking-wider text-[10px] text-slate-400">
                            {lang === 'en' ? 'Issue Date' : 'Berilgan sana'}
                          </div>
                          <div className="font-semibold text-slate-900 tabular-nums">
                            {activeCert.date}
                          </div>
                        </div>
                      </div>

                      {/* Main Certificate Title & Recipient */}
                      <div className="space-y-3 py-2">
                        <div className="text-xs font-mono uppercase tracking-[0.22em] text-blue-700 font-bold">
                          SERTIFIKAT
                        </div>
                        <div className="text-xs text-slate-500 uppercase tracking-wider font-mono">
                          {lang === 'en'
                            ? 'This certificate is awarded to'
                            : 'Ushbu sertifikat egasi'}
                        </div>
                        <div className="text-2xl sm:text-3xl font-extrabold font-display tracking-tight text-slate-950">
                          {activeCert.recipient}
                        </div>
                        <p className="text-sm text-slate-600 pt-1">
                          {lang === 'en'
                            ? 'For successfully completing the course:'
                            : 'Quyidagi kursni muvaffaqiyatli yakunlagani uchun berildi:'}
                        </p>
                        <div className="text-lg sm:text-xl font-bold font-display text-blue-900 leading-snug">
                          {activeCert.courseTitleUz}
                        </div>
                      </div>

                      {/* Signature & Verification Footer */}
                      <div className="pt-5 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                        <div>
                          <div className="text-[10px] font-mono uppercase text-slate-400">
                            {lang === 'en' ? 'Course Instructor' : 'Kurs o‘qituvchisi'}
                          </div>
                          <div className="font-bold text-slate-900 mt-0.5 text-sm">
                            {activeCert.instructor}
                          </div>
                        </div>

                        <div className="sm:text-right">
                          <div className="text-[10px] font-mono uppercase text-slate-400">
                            {lang === 'en' ? 'Verification ID' : 'Sertifikat ID'}
                          </div>
                          <div className="font-mono font-semibold text-slate-800 mt-0.5 tabular-nums">
                            {activeCert.certificateId}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="w-full h-[65vh] rounded-xl overflow-hidden border border-slate-800 bg-slate-900 flex flex-col">
                    <object
                      key={activeCert.id}
                      data={`${activeCert.pdfUrl}#view=FitH`}
                      type="application/pdf"
                      className="w-full h-full flex-1"
                    >
                      <div className="h-full flex flex-col items-center justify-center p-6 text-center space-y-3">
                        <FileText className="w-10 h-10 text-emerald-400" />
                        <p className="text-sm text-slate-300 font-mono max-w-md">
                          {lang === 'en'
                            ? 'Inline PDF preview is not supported in this browser environment. Download the verified PDF file directly below.'
                            : 'Ushbu brauzer ichida PDF oldindan ko‘rish qo‘llab-quvvatlanmaydi. Tasdiqlangan PDF faylini quyidan yuklab oling.'}
                        </p>
                        <a
                          href={activeCert.pdfUrl}
                          download={activeCert.downloadFilename}
                          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs transition-colors"
                        >
                          <Download className="w-3.5 h-3.5" />
                          <span>{lang === 'en' ? 'Download PDF' : 'PDF Yuklab olish'}</span>
                        </a>
                      </div>
                    </object>
                  </div>
                )}
              </div>

              {/* Modal Footer */}
              <div className="px-4 sm:px-6 py-2.5 border-t border-slate-800 bg-slate-950 flex flex-wrap items-center justify-between gap-3 text-[11px] font-mono text-slate-400">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span>
                    {lang === 'en' ? 'Recipient:' : 'Egasi:'}{' '}
                    <strong className="text-slate-200">{activeCert.recipient}</strong>
                  </span>
                  <span aria-hidden="true" className="text-slate-600">·</span>
                  <span>
                    {lang === 'en' ? 'Instructor:' : 'O‘qituvchi:'}{' '}
                    <strong className="text-slate-200">{activeCert.instructor}</strong>
                  </span>
                </div>

                <a
                  href={activeCert.pdfUrl}
                  download={activeCert.downloadFilename}
                  className="sm:hidden flex items-center gap-1 text-emerald-400 hover:underline font-semibold"
                >
                  <Download className="w-3 h-3" />
                  <span>{lang === 'en' ? 'Download PDF' : 'PDF Yuklab olish'}</span>
                </a>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
};
