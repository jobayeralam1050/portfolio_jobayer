import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Image as ImageIcon,
  Maximize2,
  X,
} from 'lucide-react';
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  type GalleryFilter,
  type GalleryItem,
} from '../data/gallery';
import { SectionHeader } from './SectionHeader';

function GalleryCard({
  item,
  index,
  onOpen,
}: {
  item: GalleryItem;
  index: number;
  onOpen: (index: number) => void;
}) {
  const [imgFailed, setImgFailed] = useState(false);
  const showImage = item.isUploaded && !imgFailed;

  return (
    <button
      type="button"
      onClick={() => onOpen(index)}
      className="group text-left bg-white border border-[#E2E8F0] hover:border-[#2563EB] rounded-lg overflow-hidden shadow-[0_1px_3px_rgba(23,37,84,0.04)] hover:shadow-[0_8px_22px_rgba(37,99,235,0.09)] transition-all duration-200 flex flex-col cursor-pointer"
    >
      <div className="relative w-full aspect-[4/3] bg-[#F8FAFC] overflow-hidden border-b border-[#E2E8F0]">
        {showImage ? (
          <>
            <img
              src={item.src}
              alt={item.title}
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#172554]/65 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-end justify-end p-3"
            >
              <span className="inline-flex items-center gap-1 text-[11.5px] font-medium text-white">
                <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                View
              </span>
            </div>
          </>
        ) : (
          <div className="w-full h-full p-5 flex flex-col justify-between bg-gradient-to-br from-[#F8FAFC] to-[#EFF6FF]/80 group-hover:to-[#DBEAFE]/55 transition-colors">
            <div className="flex items-center justify-between text-[11px] font-mono text-[#2563EB]">
              <span className="tabular-nums font-medium">
                Slot {String(index + 1).padStart(2, '0')}
              </span>
              <span className="w-7 h-7 rounded-md bg-white border border-[#DBEAFE] flex items-center justify-center text-[#2563EB]">
                <ImageIcon className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </div>
            <p className="text-[12.5px] text-[#475569] leading-relaxed">
              Personal photograph pending upload.
            </p>
            <p className="font-mono text-[10.5px] text-[#64748B] truncate">
              {item.src.split('/').pop()}
            </p>
          </div>
        )}
      </div>

      <div className="p-4 flex flex-col gap-1 flex-1">
        <div className="flex items-center justify-between gap-2 text-[11.5px]">
          <span className="text-[#2563EB] font-semibold truncate">{item.category}</span>
          <span className="font-mono tabular-nums text-[#64748B] shrink-0">
            {item.date}
          </span>
        </div>
        <h3 className="font-serif text-[1.02rem] font-semibold text-[#172554] leading-snug group-hover:text-[#2563EB] transition-colors">
          {item.title}
        </h3>
        <p className="text-[12.5px] text-[#64748B] line-clamp-2 leading-relaxed">
          {item.caption}
        </p>
      </div>
    </button>
  );
}

export function GallerySection() {
  const [selectedCategory, setSelectedCategory] = useState<GalleryFilter>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [lightboxImgFailed, setLightboxImgFailed] = useState(false);

  const categoryCounts = useMemo(() => {
    const counts = new Map<GalleryFilter, number>();
    counts.set('All', GALLERY_ITEMS.length);
    for (const item of GALLERY_ITEMS) {
      counts.set(item.category, (counts.get(item.category) ?? 0) + 1);
    }
    return counts;
  }, []);

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'All') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const activeItem =
    lightboxIndex !== null ? filteredItems[lightboxIndex] ?? null : null;

  useEffect(() => {
    setLightboxImgFailed(false);
  }, [lightboxIndex, activeItem?.src]);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const goPrev = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || filteredItems.length === 0) return null;
      return (prev - 1 + filteredItems.length) % filteredItems.length;
    });
  }, [filteredItems.length]);

  const goNext = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || filteredItems.length === 0) return null;
      return (prev + 1) % filteredItems.length;
    });
  }, [filteredItems.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = originalOverflow;
      document.removeEventListener('keydown', handleKey);
    };
  }, [lightboxIndex, closeLightbox, goPrev, goNext]);

  const uploadedCount = GALLERY_ITEMS.filter((item) => item.isUploaded).length;

  return (
    <section
      id="gallery"
      className="py-12 md:py-16 bg-[#F8FAFC] border-b border-[#E2E8F0]"
    >
      <div className="mx-auto max-w-[1080px] px-5 sm:px-6">
        <SectionHeader
          eyebrow="Visual Archive"
          title="Photo Gallery"
          subtitle="Selected moments across academic research, leadership, conferences, volunteering, sports, and campus activities."
        />

        {uploadedCount === 0 && (
          <p className="mb-6 text-[13px] text-[#475569] bg-[#EFF6FF] border border-[#DBEAFE] rounded-lg px-4 py-3">
            Personal photographs are pending upload. Each frame reserves a category
            slot for future photographs from academic, leadership, and campus events.
          </p>
        )}

        {/* Interactive Category Tabs */}
        <div
          role="tablist"
          aria-label="Gallery categories"
          className="mb-6 flex flex-wrap items-center gap-1.5"
        >
          {GALLERY_CATEGORIES.map((category) => {
            const count = categoryCounts.get(category) ?? 0;
            const isActive = selectedCategory === category;

            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => {
                  setSelectedCategory(category);
                  setLightboxIndex(null);
                }}
                className={`px-3 py-1.5 text-[12.5px] font-medium rounded-md whitespace-nowrap shrink-0 transition-colors cursor-pointer border ${
                  isActive
                    ? 'bg-[#2563EB] text-white border-[#2563EB] shadow-[0_2px_6px_rgba(37,99,235,0.2)]'
                    : 'bg-white text-[#475569] border-[#E2E8F0] hover:border-[#93C5FD] hover:text-[#172554]'
                }`}
              >
                {category}
                <span
                  className={`font-mono text-[11px] tabular-nums ml-1.5 ${
                    isActive ? 'text-white/80' : 'text-[#94A3B8]'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* 3-Column Card Grid */}
        {filteredItems.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredItems.map((item, idx) => (
              <GalleryCard
                key={item.id}
                item={item}
                index={idx}
                onOpen={setLightboxIndex}
              />
            ))}
          </div>
        ) : (
          <div className="py-12 text-center bg-white border border-[#E2E8F0] rounded-lg">
            <p className="text-sm text-[#64748B]">
              No photographs in {selectedCategory} yet.
            </p>
          </div>
        )}
      </div>

      {/* Lightbox Viewer */}
      {activeItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-50 bg-[#172554]/85 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
          onClick={closeLightbox}
        >
          <div
            className="animate-modal-enter relative w-full max-w-3xl bg-white rounded-lg overflow-hidden shadow-2xl max-h-[90vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-3.5 border-b border-[#E2E8F0] flex items-center justify-between gap-4 text-[12.5px]">
              <span className="text-[#64748B]">
                <strong className="text-[#2563EB] font-semibold">
                  {activeItem.category}
                </strong>{' '}
                ·{' '}
                <span className="font-mono tabular-nums">
                  {lightboxIndex + 1} / {filteredItems.length}
                </span>
              </span>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close lightbox"
                className="w-8 h-8 inline-flex items-center justify-center rounded-md text-[#64748B] hover:text-[#172554] hover:bg-[#EFF6FF] cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="overflow-y-auto flex-1">
              <div className="relative bg-[#F8FAFC] aspect-[16/10] max-h-[52vh] flex items-center justify-center overflow-hidden">
                {activeItem.isUploaded && !lightboxImgFailed ? (
                  <img
                    src={activeItem.src}
                    alt={activeItem.title}
                    referrerPolicy="no-referrer"
                    onError={() => setLightboxImgFailed(true)}
                    className="w-full h-full object-contain bg-[#172554]"
                  />
                ) : (
                  <div className="p-6 text-center max-w-md space-y-2.5">
                    <div className="w-12 h-12 rounded-lg bg-[#EFF6FF] border border-[#DBEAFE] flex items-center justify-center text-[#2563EB] mx-auto">
                      <ImageIcon className="w-6 h-6" aria-hidden="true" />
                    </div>
                    <p className="font-serif text-lg font-semibold text-[#172554]">
                      Photograph Slot Reserved
                    </p>
                    <p className="text-[13px] text-[#64748B]">
                      Place your image at{' '}
                      <code className="font-mono text-[12px] text-[#172554] bg-white px-1.5 py-0.5 border border-[#E2E8F0] rounded">
                        public{activeItem.src}
                      </code>{' '}
                      and set <code className="font-mono text-[12px]">isUploaded: true</code>{' '}
                      in <code className="font-mono text-[12px]">src/data/gallery.ts</code>.
                    </p>
                  </div>
                )}

                {filteredItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={goPrev}
                      aria-label="Previous image"
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-md bg-white/95 hover:bg-[#EFF6FF] border border-[#E2E8F0] text-[#172554] flex items-center justify-center shadow-sm cursor-pointer"
                    >
                      <ChevronLeft className="w-4.5 h-4.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={goNext}
                      aria-label="Next image"
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-md bg-white/95 hover:bg-[#EFF6FF] border border-[#E2E8F0] text-[#172554] flex items-center justify-center shadow-sm cursor-pointer"
                    >
                      <ChevronRight className="w-4.5 h-4.5" aria-hidden="true" />
                    </button>
                  </>
                )}
              </div>

              <div className="p-5 sm:p-6 space-y-1.5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3
                    id="lightbox-title"
                    className="font-serif text-xl font-semibold text-[#172554]"
                  >
                    {activeItem.title}
                  </h3>
                  <span className="font-mono text-[12px] font-medium text-[#2563EB] tabular-nums">
                    {activeItem.date}
                  </span>
                </div>
                <p className="text-[13.5px] font-medium text-[#1E293B]">
                  {activeItem.caption}
                </p>
                <p className="text-[13.5px] text-[#64748B] leading-relaxed">
                  {activeItem.description}
                </p>
              </div>
            </div>

            {filteredItems.length > 1 && (
              <div className="px-5 py-3 bg-[#F8FAFC] border-t border-[#E2E8F0] flex items-center justify-between text-[12.5px]">
                <button
                  type="button"
                  onClick={goPrev}
                  className="inline-flex items-center gap-1 font-medium text-[#172554] hover:text-[#2563EB] cursor-pointer"
                >
                  <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  Previous
                </button>
                <span className="hidden sm:inline text-[#64748B] text-[12px]">
                  Arrow keys to browse · Esc to close
                </span>
                <button
                  type="button"
                  onClick={goNext}
                  className="inline-flex items-center gap-1 font-medium text-[#172554] hover:text-[#2563EB] cursor-pointer"
                >
                  Next
                  <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
