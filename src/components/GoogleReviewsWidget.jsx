'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Star, ExternalLink } from 'lucide-react';

export default function GoogleReviewsWidget() {
  const containerRef = useRef(null);
  // Free, self-hosted Google Places API widget (replaces the earlier
  // Elfsight embed — no branding, no third-party script, no view limits).
  // Only fetch once the widget is actually about to enter the viewport,
  // same lazy-load approach used for the old Elfsight script.
  const [shouldLoad, setShouldLoad] = useState(false);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      setShouldLoad(true);
      return;
    }
    const node = containerRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: '300px 0px' }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!shouldLoad) return;
    setLoading(true);
    fetch('/api/google-reviews', { headers: { Accept: 'application/json' } })
      .then((res) => res.json())
      .then((json) => setData(json))
      .catch(() => setData({ error: true }))
      .finally(() => setLoading(false));
  }, [shouldLoad]);

  // Not configured yet (no API key/Place ID set), or the request failed with
  // nothing to show: hide the section entirely rather than show a broken box.
  if (data && (data.error || !data.isConfigured || !data.reviews?.length)) {
    return <div ref={containerRef} />;
  }

  return (
    <div className="w-full min-w-0" ref={containerRef}>
      <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-5 sm:p-8 md:p-10 shadow-2xl relative min-w-0 overflow-hidden backdrop-blur-sm">
        <div className="absolute top-0 right-1/4 w-80 h-40 bg-amber-500/5 blur-[80px] pointer-events-none rounded-full" />

        <div className="text-center max-w-2xl mx-auto mb-6 sm:mb-8 space-y-2 relative z-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/30 text-xs font-bold">
            <Star className="w-3.5 h-3.5 fill-current" />
            <span>Verified Student Feedback</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
            Google Reviews from Our Students
          </h3>
          <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
            Live reviews from students across Pakistan learning German online for study, work, and visa goals.
          </p>
          {data?.averageRating && (
            <div className="flex items-center justify-center gap-2 pt-1">
              <div className="flex items-center gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${i < Math.round(data.averageRating) ? 'text-amber-400 fill-current' : 'text-slate-700'}`}
                  />
                ))}
              </div>
              <span className="text-sm font-bold text-white">{data.averageRating.toFixed(1)}</span>
              <span className="text-xs text-slate-400">({data.totalReviews} reviews)</span>
            </div>
          )}
        </div>

        <div className="min-w-0 w-full relative z-10">
          {loading && !data && (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="h-40 rounded-2xl bg-slate-800/50 animate-pulse" />
              ))}
            </div>
          )}

          {data?.reviews?.length > 0 && (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {data.reviews.slice(0, 6).map((review) => (
                <div
                  key={review.id}
                  className="bg-slate-950/60 border border-slate-800 rounded-2xl p-4 sm:p-5 flex flex-col gap-2 min-w-0"
                >
                  <div className="flex items-center gap-2.5">
                    {review.avatar ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={review.avatar}
                        alt={review.author}
                        className="w-8 h-8 rounded-full shrink-0"
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <div className="w-8 h-8 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center text-xs font-bold shrink-0">
                        {review.author?.[0] || 'G'}
                      </div>
                    )}
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-white truncate">{review.author}</p>
                      <p className="text-[10px] text-slate-500">{review.relativeTime}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3 h-3 ${i < review.rating ? 'text-amber-400 fill-current' : 'text-slate-700'}`}
                      />
                    ))}
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed line-clamp-4">{review.text}</p>
                </div>
              ))}
            </div>
          )}

          {data?.placeUrl && (
            <div className="flex justify-center pt-6">
              <a
                href={data.placeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-400 hover:text-amber-300 transition-colors"
              >
                See all reviews on Google <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
