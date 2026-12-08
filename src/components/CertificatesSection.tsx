import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Download, ExternalLink, X } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { E_CERTIFICATES } from '../data/projects';
import type { CertificateItem } from '../utils/portfolioLogic';
import { MotionReveal } from './MotionReveal';

export function CertificatesSection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const prefersReduced = useReducedMotion();

  const selectedCert: CertificateItem | null =
    selectedIndex !== null ? E_CERTIFICATES[selectedIndex] ?? null : null;

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedIndex(null);
      } else if (event.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + E_CERTIFICATES.length) % E_CERTIFICATES.length
        );
      } else if (event.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % E_CERTIFICATES.length
        );
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedIndex]);

  return (
    <section
      id="certificates"
      aria-labelledby="certificates-heading"
      className="py-20 sm:py-28 px-5 sm:px-8 border-b border-[#D5DAF4] dark:border-[#2A2E54] transition-colors duration-200"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <MotionReveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-10 border-b border-[#D5DAF4] dark:border-[#2A2E54]">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#220DA2] dark:text-[#8F9CFF] mb-2">
                E-Certificates
              </p>
              <h2
                id="certificates-heading"
                className="text-3xl sm:text-4xl font-medium tracking-tight text-[#141232] dark:text-[#F3F5FF]"
                style={{ textWrap: 'balance' }}
              >
                Certificates of{' '}
                <em className="italic font-normal text-[#220DA2] dark:text-[#8F9CFF]">
                  participation
                </em>
                .
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#4D4F75] dark:text-[#A6ABD1]">
                Kept separate from my design projects—e-certificates earned from DICT workshops
                and webinars I&apos;ve attended. Click any certificate to inspect or open the PDF.
              </p>
            </div>

            <p className="font-mono text-xs text-[#4D4F75] dark:text-[#A6ABD1] tabular-nums shrink-0">
              {E_CERTIFICATES.length} Certificates
            </p>
          </div>
        </MotionReveal>

        {/* Clean 3-Column E-Certificate Shelf */}
        <div
          data-testid="certificates-grid"
          className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7"
        >
          {E_CERTIFICATES.map((cert, index) => (
            <motion.article
              key={cert.id}
              data-testid={`certificate-card-${cert.id}`}
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.16 }}
              transition={{
                duration: 0.48,
                delay: index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex flex-col bg-white dark:bg-[#15172E] border border-[#D5DAF4] dark:border-[#2A2E54] rounded-2xl p-4 sm:p-5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1"
            >
              {/* Clickable Landscape Certificate Preview */}
              <button
                type="button"
                onClick={() => setSelectedIndex(index)}
                aria-label={`Inspect ${cert.title}`}
                className="group relative w-full aspect-[4/3] rounded-xl overflow-hidden border border-[#D5DAF4] dark:border-[#2A2E54] bg-[#F3F5FF]/70 dark:bg-[#0D0E1D] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#220DA2] dark:focus-visible:ring-[#8F9CFF]"
              >
                <img
                  src={cert.previewImage}
                  alt={cert.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain bg-white transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]"
                />
              </button>

              {/* Clean Unboxed Metadata */}
              <div className="mt-4 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-baseline justify-between gap-2 text-xs font-mono text-[#4D4F75] dark:text-[#A6ABD1]">
                    <span className="tabular-nums">{cert.indexNumber}</span>
                    <span>{cert.dateLabel}</span>
                  </div>

                  <h3 className="mt-1.5 text-base font-semibold leading-snug text-[#141232] dark:text-[#F3F5FF]">
                    {cert.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#4D4F75] dark:text-[#A6ABD1]">
                    {cert.issuerLabel} <span aria-hidden="true">·</span> {cert.certificateType}
                  </p>
                  {cert.certificateNumber && (
                    <p className="mt-1 font-mono text-[11px] text-[#4D4F75] dark:text-[#A6ABD1] tabular-nums">
                      Cert. No. {cert.certificateNumber}
                    </p>
                  )}
                </div>

                {/* Clean Unboxed Actions */}
                <div className="mt-4 pt-3 border-t border-[#D5DAF4] dark:border-[#2A2E54] flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedIndex(index)}
                    className="text-xs font-medium text-[#220DA2] dark:text-[#8F9CFF] hover:underline underline-offset-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#220DA2] dark:focus-visible:ring-[#8F9CFF] rounded-xs"
                  >
                    Inspect
                  </button>

                  <a
                    href={cert.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open PDF for ${cert.title}`}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#141232] dark:text-[#F3F5FF] hover:text-[#220DA2] dark:hover:text-[#8F9CFF] underline decoration-[#141232]/30 dark:decoration-[#F3F5FF]/35 hover:decoration-[#220DA2] dark:hover:decoration-[#8F9CFF] underline-offset-4 whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#220DA2] dark:focus-visible:ring-[#8F9CFF] rounded-xs"
                  >
                    <span>Open PDF</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Lightbox Modal for Inspecting Full E-Certificate & Downloading PDF */}
      {selectedCert && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
          data-testid="certificate-modal"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#141232]/60 dark:bg-black/75 backdrop-blur-xs"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedIndex(null);
          }}
        >
          <div className="relative w-full max-w-4xl max-h-[90vh] bg-white dark:bg-[#15172E] border border-[#D5DAF4] dark:border-[#2A2E54] rounded-2xl overflow-hidden shadow-2xl flex flex-col">
            <div className="flex items-center justify-between gap-4 px-5 sm:px-6 py-4 border-b border-[#D5DAF4] dark:border-[#2A2E54] shrink-0">
              <div className="min-w-0">
                <p className="text-xs font-mono text-[#220DA2] dark:text-[#8F9CFF] tabular-nums">
                  {selectedCert.indexNumber} <span aria-hidden="true">·</span>{' '}
                  {selectedCert.dateLabel} <span aria-hidden="true">·</span>{' '}
                  {selectedCert.issuerLabel}
                </p>
                <h3
                  id="cert-modal-title"
                  className="text-base sm:text-lg font-semibold text-[#141232] dark:text-[#F3F5FF] truncate"
                >
                  {selectedCert.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Close certificate preview"
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-[#4D4F75] dark:text-[#A6ABD1] hover:text-[#141232] dark:hover:text-[#F3F5FF] hover:bg-[#F3F5FF] dark:hover:bg-[#1D203D] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#220DA2] dark:focus-visible:ring-[#8F9CFF] shrink-0"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="overflow-y-auto p-5 sm:p-6">
              <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden border border-[#D5DAF4] dark:border-[#2A2E54] bg-[#F3F5FF] dark:bg-[#0D0E1D] flex items-center justify-center">
                <img
                  src={selectedCert.previewImage}
                  alt={selectedCert.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain bg-white"
                />
              </div>

              <p className="mt-4 text-xs sm:text-sm leading-relaxed text-[#4D4F75] dark:text-[#A6ABD1]">
                {selectedCert.description}
              </p>

              <div className="mt-5 pt-4 border-t border-[#D5DAF4] dark:border-[#2A2E54] flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={selectedCert.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 min-h-[38px] px-4 py-2 rounded-full text-xs font-medium bg-[#220DA2] dark:bg-[#8F9CFF] text-white dark:text-[#0D0E1D] hover:opacity-92 transition-opacity whitespace-nowrap"
                  >
                    <span>Open PDF</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>

                  <a
                    href={selectedCert.pdfUrl}
                    download
                    className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-2 text-xs font-medium text-[#4D4F75] dark:text-[#A6ABD1] hover:text-[#220DA2] dark:hover:text-[#8F9CFF] underline underline-offset-4 whitespace-nowrap transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Download PDF</span>
                  </a>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIndex(
                        (selectedIndex - 1 + E_CERTIFICATES.length) % E_CERTIFICATES.length
                      )
                    }
                    aria-label="Previous certificate"
                    className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#D5DAF4] dark:border-[#2A2E54] text-[#4D4F75] dark:text-[#A6ABD1] hover:text-[#220DA2] dark:hover:text-[#8F9CFF] hover:border-[#220DA2] dark:hover:border-[#8F9CFF] cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <span className="font-mono text-xs text-[#4D4F75] dark:text-[#A6ABD1] tabular-nums px-1">
                    {selectedIndex + 1} / {E_CERTIFICATES.length}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIndex((selectedIndex + 1) % E_CERTIFICATES.length)
                    }
                    aria-label="Next certificate"
                    className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#D5DAF4] dark:border-[#2A2E54] text-[#4D4F75] dark:text-[#A6ABD1] hover:text-[#220DA2] dark:hover:text-[#8F9CFF] hover:border-[#220DA2] dark:hover:border-[#8F9CFF] cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
