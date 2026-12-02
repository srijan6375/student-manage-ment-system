import React, { useState } from 'react';
import { Megaphone, Search, Calendar, User } from 'lucide-react';

export default function StudentAnnouncementsView({ announcements = [] }) {
  const [search, setSearch] = useState('');

  const filtered = announcements.filter((a) => {
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return (
      (a.title || '').toLowerCase().includes(q) ||
      (a.body || '').toLowerCase().includes(q) ||
      (a.postedBy || '').toLowerCase().includes(q)
    );
  });

  return (
    <div className="flex max-w-[1280px] flex-col gap-4.5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-[var(--font-heading)] text-2xl font-bold tracking-tight text-[var(--slate-900)]">
            Announcements
          </h1>
          <p className="mt-1 text-[13px] text-[var(--slate-500)]">
            Official class notices, exam schedules, and academic updates from your faculty.
          </p>
        </div>
        <div className="relative flex min-w-[240px] items-center">
          <Search size={14} className="pointer-events-none absolute left-2.5 text-[var(--slate-400)]" />
          <input
            type="text"
            className="text-input w-full pl-8!"
            placeholder="Search announcements"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="flex flex-col gap-3">
        {filtered.length > 0 ? (
          filtered.map((item) => (
            <article
              className="flex items-start gap-3.5 rounded-2xl border border-[var(--border-light)] bg-[var(--bg-surface)] px-5 py-4.5 shadow-xs"
              key={item.id}
            >
              <div className="grid h-9.5 w-9.5 shrink-0 place-items-center rounded-xl bg-[var(--primary-50)] text-[var(--primary-600)]">
                <Megaphone size={18} />
              </div>
              <div className="flex-1">
                <div className="mb-1.5 flex items-start justify-between gap-3">
                  <h3 className="font-[var(--font-heading)] text-[15px] font-bold text-[var(--slate-900)]">
                    {item.title}
                  </h3>
                  <span className="inline-flex items-center rounded-md border border-[var(--primary-200)] bg-[var(--primary-50)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--primary-600)]">
                    Notice
                  </span>
                </div>
                <p className="mb-2.5 text-[13px] leading-relaxed text-[var(--slate-600)]">{item.body}</p>
                <div className="flex flex-wrap gap-4 text-[11.5px] text-[var(--slate-400)]">
                  <span className="inline-flex items-center gap-1.5">
                    <User size={12} /> Posted by {item.postedBy || 'Administration'}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar size={12} />{' '}
                    {item.createdAt
                      ? new Date(item.createdAt).toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' })
                      : 'Recent'}
                  </span>
                </div>
              </div>
            </article>
          ))
        ) : (
          <div className="rounded-2xl border border-[var(--border-light)] bg-[var(--bg-surface)] px-4 py-6 text-center text-xs text-[var(--slate-400)]">
            No announcements match your search or none have been posted for your class yet.
          </div>
        )}
      </div>
    </div>
  );
}
