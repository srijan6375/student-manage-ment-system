import React from 'react';
import { X, Download, Printer, FileText, CheckCircle2 } from 'lucide-react';

export default function ReportModal({ isOpen, onClose, students, showToast }) {
  if (!isOpen) return null;

  const downloadCSV = () => {
    const headers = ['Student ID', 'Student Name', 'Section', 'Attendance (%)', 'Overall Score (%)', 'Growth (pts)', 'Status', 'Class Rank'];
    const rows = students.map(s => [
      s.id,
      `"${s.name}"`,
      s.section,
      s.attendance,
      s.score,
      s.growth,
      s.status,
      `"${s.rank}"`
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `aster_institute_grade_10a_report_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    showToast('Class performance report downloaded as CSV');
    onClose();
  };

  const printReport = () => {
    window.print();
  };

  return (
    <div
      className="fixed inset-0 bg-[rgba(15,23,42,0.65)] backdrop-blur-[4px] flex items-center justify-center p-4 z-[9999] animate-[fadeIn_0.15s_ease-out]"
      onClick={onClose}
    >
      <div
        className="bg-[var(--bg-surface)] rounded-[var(--radius-xl)] shadow-[var(--shadow-lg)] w-full max-w-[640px] max-h-[90vh] overflow-y-auto border border-[var(--border-light)] animate-[scaleIn_0.2s_cubic-bezier(0.16,1,0.3,1)] transition-[background-color,border-color,color,box-shadow] duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between pt-5 px-[22px] pb-4 border-b border-[var(--border-light)]">
          <div className="flex items-center gap-3">
            <div className="w-[38px] h-[38px] rounded-[var(--radius-md)] bg-[var(--primary-50)] text-[var(--primary-600)] flex items-center justify-center shrink-0">
              <FileText size={18} />
            </div>
            <div>
              <h2 className="[font-family:var(--font-heading)] text-[17px] font-bold text-[var(--slate-900)]">Export Class Report</h2>
              <p className="text-xs text-[var(--slate-500)] mt-0.5">Grade 10-A · Fall Term 2026 Academic Assessment Report</p>
            </div>
          </div>
          <button
            className="p-1.5 rounded-[var(--radius-sm)] text-[var(--slate-400)] transition-all duration-150 hover:bg-[var(--slate-100)] hover:text-[var(--slate-800)] cursor-pointer"
            onClick={onClose}
          >
            <X size={18} />
          </button>
        </div>

        <div className="py-5 px-[22px]">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-[var(--slate-50)] border border-[var(--border-light)] rounded-[var(--radius-md)] py-3 px-3.5 mb-[18px]">
            <div className="flex flex-col">
              <span className="text-[10.5px] text-[var(--slate-400)] font-medium">Total Cohort</span>
              <span className="text-[13px] font-bold text-[var(--slate-800)] mt-0.5">{students.length} students</span>
            </div>
            <div className="flex flex-col">
              <span className="text-[10.5px] text-[var(--slate-400)] font-medium">Class Average</span>
              <span className="text-[13px] font-bold text-[var(--slate-800)] mt-0.5">
                {Math.round(students.reduce((a, b) => a + b.score, 0) / students.length)}%
              </span>
            </div>
            <div className="flex flex-col">
              <span className="text-[10.5px] text-[var(--slate-400)] font-medium">Average Attendance</span>
              <span className="text-[13px] font-bold text-[var(--slate-800)] mt-0.5">
                {Math.round(students.reduce((a, b) => a + b.attendance, 0) / students.length)}%
              </span>
            </div>
            <div className="flex flex-col">
              <span className="text-[10.5px] text-[var(--slate-400)] font-medium">Lead Faculty</span>
              <span className="text-[13px] font-bold text-[var(--slate-800)] mt-0.5">Daniel Reed</span>
            </div>
          </div>

          <div className="max-h-[280px] overflow-y-auto border border-[var(--border-light)] rounded-[var(--radius-md)]">
            <table className="w-full border-collapse text-xs [&_th]:bg-[var(--slate-50)] [&_th]:py-2 [&_th]:px-2.5 [&_th]:font-semibold [&_th]:text-[var(--slate-400)] [&_th]:text-left [&_th]:border-b [&_th]:border-[var(--border-light)] [&_td]:py-[9px] [&_td]:px-2.5 [&_td]:border-b [&_td]:border-[var(--border-light)]">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>NAME</th>
                  <th>ATTEND.</th>
                  <th>SCORE</th>
                  <th>GROWTH</th>
                  <th>STATUS</th>
                </tr>
              </thead>
              <tbody>
                {students.map(s => (
                  <tr key={s.id}>
                    <td className="text-[var(--slate-700)]">{s.id}</td>
                    <td className="text-[var(--slate-700)] font-semibold">{s.name}</td>
                    <td className="text-[var(--slate-700)]">{s.attendance}%</td>
                    <td className="text-[var(--slate-700)]">{s.score}%</td>
                    <td className="text-[#10b981] font-semibold">+{s.growth} pts</td>
                    <td className="text-[var(--slate-700)]">
                      <span className={`badge ${s.status === 'Needs support' ? 'badge-draft' : 'badge-active'}`}>
                        {s.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="flex items-center justify-end gap-2.5 py-4 px-[22px] border-t border-[var(--border-light)] bg-[var(--slate-50)]">
          <button type="button" className="btn btn-secondary" onClick={printReport}>
            <Printer size={16} />
            <span>Print Report</span>
          </button>
          <button type="button" className="btn btn-primary" onClick={downloadCSV}>
            <Download size={16} />
            <span>Download CSV Data</span>
          </button>
        </div>
      </div>
    </div>
  );
}
