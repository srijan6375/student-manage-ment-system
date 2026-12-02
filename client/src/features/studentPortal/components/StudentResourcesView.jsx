import React, { useState } from 'react';
import { FolderOpen, Search, ExternalLink, FileText, User, Calendar } from 'lucide-react';

export default function StudentResourcesView({
  resources = [],
  courses = [],
  onFilterCourse
}) {
  const [search, setSearch] = useState('');
  const [selectedCourseId, setSelectedCourseId] = useState('');

  const handleCourseChange = (val) => {
    setSelectedCourseId(val);
    if (onFilterCourse) {
      onFilterCourse(val);
    }
  };

  const filtered = resources.filter((res) => {
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return (
      (res.title || '').toLowerCase().includes(q) ||
      (res.course || '').toLowerCase().includes(q) ||
      (res.uploadedBy || '').toLowerCase().includes(q)
    );
  });

  return (
    <div className="flex max-w-[1280px] flex-col gap-4.5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-[var(--font-heading)] text-2xl font-bold tracking-tight text-[var(--slate-900)]">
            Learning resources
          </h1>
          <p className="mt-1 text-[13px] text-[var(--slate-500)]">
            Download lecture slides, formula sheets, lab guides, and study materials for your enrolled courses.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative flex min-w-[210px] items-center">
            <Search size={14} className="pointer-events-none absolute left-2.5 text-[var(--slate-400)]" />
            <input
              type="text"
              className="text-input w-full pl-8!"
              placeholder="Search resources"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <select
            className="select-input"
            value={selectedCourseId}
            onChange={(e) => handleCourseChange(e.target.value)}
          >
            <option value="">All enrolled courses</option>
            {courses.map((c) => (
              <option key={c.id} value={c.id}>{c.code} · {c.name}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.length > 0 ? (
          filtered.map((res) => {
            const targetUrl = res.fileUrl || res.link || '#';
            return (
              <div className="flex flex-col gap-2.5 rounded-2xl border border-[var(--border-light)] bg-[var(--bg-surface)] px-5 py-4.5 shadow-xs" key={res.id}>
                <div className="flex items-center justify-between gap-2">
                  <div className="grid h-8.5 w-8.5 shrink-0 place-items-center rounded-md bg-[var(--primary-50)] text-[var(--primary-600)]">
                    <FileText size={18} />
                  </div>
                  <span className="inline-flex items-center rounded-md border border-[var(--primary-200)] bg-[var(--primary-50)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--primary-600)]">
                    {res.course || 'General'}
                  </span>
                </div>

                <h3 className="text-sm font-bold text-[var(--slate-900)]">{res.title}</h3>

                <div className="flex flex-col gap-1 text-[11.5px] text-[var(--slate-500)]">
                  <span className="inline-flex items-center gap-1.5"><User size={12} /> {res.uploadedBy || 'Faculty'}</span>
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar size={12} />{' '}
                    {res.createdAt
                      ? new Date(res.createdAt).toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' })
                      : 'Available'}
                  </span>
                </div>

                {targetUrl !== '#' ? (
                  <a
                    href={targetUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary btn-sm mt-auto self-start no-underline"
                  >
                    <ExternalLink size={14} />
                    <span>Open resource</span>
                  </a>
                ) : (
                  <span className="mt-auto text-xs text-[var(--slate-500)]">
                    <FolderOpen size={13} className="mr-1 inline" />
                    Material attached in class
                  </span>
                )}
              </div>
            );
          })
        ) : (
          <div className="col-span-full rounded-2xl border border-[var(--border-light)] bg-[var(--bg-surface)] px-4 py-6 text-center text-xs text-[var(--slate-400)]">
            No resources found for the selected course or search query.
          </div>
        )}
      </div>
    </div>
  );
}
