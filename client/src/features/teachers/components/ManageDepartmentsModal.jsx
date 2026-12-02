import React, { useState } from 'react';
import { X, Plus, Building2, Trash2, Check, Layers, Pencil } from 'lucide-react';

export default function ManageDepartmentsModal({
  isOpen,
  onClose,
  departments = [],
  onAddDepartment,
  onRenameDepartment,
  onDeleteDepartment,
  teachers = []
}) {
  const [newDeptName, setNewDeptName] = useState('');
  const [editingDeptName, setEditingDeptName] = useState(null);
  const [deptRenameInput, setDeptRenameInput] = useState('');

  if (!isOpen) return null;

  const handleCreate = (e) => {
    e.preventDefault();
    if (!newDeptName.trim()) return;

    const trimmed = newDeptName.trim();
    if (departments.some(d => d.toLowerCase() === trimmed.toLowerCase())) {
      alert(`Department "${trimmed}" already exists.`);
      return;
    }

    onAddDepartment(trimmed);
    setNewDeptName('');
  };

  const handleSaveRename = (oldName) => {
    const trimmed = deptRenameInput.trim();
    if (!trimmed || trimmed === oldName) {
      setEditingDeptName(null);
      return;
    }

    if (onRenameDepartment) {
      onRenameDepartment(oldName, trimmed);
    } else {
      if (onDeleteDepartment) onDeleteDepartment(oldName);
      if (onAddDepartment) onAddDepartment(trimmed);
    }
    setEditingDeptName(null);
  };

  return (
    <div
      className="fixed inset-0 bg-[rgba(15,23,42,0.65)] backdrop-blur-[4px] flex items-center justify-center p-4 z-[9999] animate-[fadeIn_0.15s_ease-out]"
      onClick={onClose}
    >
      <div
        className="bg-[var(--bg-surface)] rounded-[var(--radius-xl)] shadow-[var(--shadow-lg)] w-full max-w-[520px] max-h-[90vh] overflow-y-auto border border-[var(--border-light)] animate-[scaleIn_0.2s_cubic-bezier(0.16,1,0.3,1)] transition-[background-color,border-color,color,box-shadow] duration-400"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between pt-5 px-[22px] pb-4 border-b border-[var(--border-light)]">
          <div className="flex items-center gap-3">
            <div className="w-[38px] h-[38px] rounded-[var(--radius-md)] bg-[var(--primary-50)] text-[var(--primary-600)] flex items-center justify-center shrink-0">
              <Building2 size={18} />
            </div>
            <div>
              <h2 className="font-[family-name:var(--font-heading)] text-[17px] font-bold text-[var(--slate-900)]">
                Manage Institute Departments
              </h2>
              <p className="text-[12px] text-[var(--slate-500)] mt-[2px]">
                Add or organize academic faculties for educator assignments.
              </p>
            </div>
          </div>
          <button
            className="p-1.5 rounded-[var(--radius-sm)] text-[var(--slate-400)] transition-all duration-150 ease-in-out hover:bg-[var(--slate-100)]! hover:text-[var(--slate-800)]"
            onClick={onClose}
            aria-label="Close modal"
          >
            <X size={18} />
          </button>
        </div>

        <div className="py-5 px-[22px] flex flex-col gap-4">
          {/* Add New Department Inline Form */}
          <form onSubmit={handleCreate} className="flex gap-2 items-center">
            <input
              type="text"
              className="text-input flex-1"
              placeholder="e.g. Robotics & AI, Business Studies, Music..."
              value={newDeptName}
              onChange={(e) => setNewDeptName(e.target.value)}
              required
            />
            <button type="submit" className="btn btn-primary whitespace-nowrap">
              <Plus size={15} />
              <span>Add Department</span>
            </button>
          </form>

          {/* Department List */}
          <div>
            <div className="text-[13px] font-bold text-[var(--slate-800)] border-t border-[var(--border-light)] pt-[14px] mt-1 mb-2">
              Current Departments ({departments.length})
            </div>

            <div className="flex flex-col gap-2 max-h-[260px] overflow-y-auto border border-[var(--border-light)] rounded-[var(--radius-md)] p-2">
              {departments.map((dept) => {
                const teacherCount = teachers.filter(t => t.department === dept).length;
                return (
                  <div
                    key={dept}
                    className="flex items-center justify-between py-2 px-3 rounded-[var(--radius-sm)] bg-[var(--bg-card)] border border-[var(--border-light)]"
                  >
                    {editingDeptName === dept ? (
                      <div className="flex items-center gap-1.5 flex-1 mr-[10px]">
                        <input
                          type="text"
                          className="text-input text-[13px]! py-[3px]! px-2!"
                          value={deptRenameInput}
                          onChange={(e) => setDeptRenameInput(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') handleSaveRename(dept);
                            if (e.key === 'Escape') setEditingDeptName(null);
                          }}
                          autoFocus
                        />
                        <button
                          type="button"
                          className="btn btn-primary btn-sm py-[3px]! px-2!"
                          onClick={() => handleSaveRename(dept)}
                          title="Save department name"
                        >
                          <Check size={12} />
                        </button>
                        <button
                          type="button"
                          className="btn btn-secondary btn-sm py-[3px]! px-1.5!"
                          onClick={() => setEditingDeptName(null)}
                          title="Cancel"
                        >
                          ✕
                        </button>
                      </div>
                    ) : (
                      <div className="flex items-center gap-[10px]">
                        <Layers size={15} className="text-[var(--primary-600)]" />
                        <span className="font-semibold text-[13.5px] text-[var(--slate-800)]">
                          {dept}
                        </span>
                        <span className="text-[11px] text-[var(--slate-400)] bg-[var(--slate-100)] py-px px-1.5 rounded-[10px]">
                          {teacherCount} {teacherCount === 1 ? 'educator' : 'educators'}
                        </span>
                      </div>
                    )}

                    <div className="flex gap-1 items-center">
                      {editingDeptName !== dept && (
                        <button
                          type="button"
                          className="inline-flex items-center justify-center p-1 text-[var(--slate-600)] bg-transparent border-0 rounded-[var(--radius-sm)] cursor-pointer transition-all duration-150 ease-in-out hover:text-[var(--primary-600)] hover:bg-[var(--slate-50)]!"
                          onClick={() => {
                            setEditingDeptName(dept);
                            setDeptRenameInput(dept);
                          }}
                          title={`Rename ${dept} department`}
                        >
                          <Pencil size={13} />
                        </button>
                      )}

                      {onDeleteDepartment && (
                        <button
                          type="button"
                          className="inline-flex items-center justify-center p-1 text-[var(--slate-400)] bg-transparent border-0 rounded-[var(--radius-sm)] cursor-pointer transition-all duration-150 ease-in-out hover:text-[#ef4444] hover:bg-[#fee2e2]!"
                          onClick={() => {
                            if (window.confirm(`Delete department "${dept}"?`)) {
                              onDeleteDepartment(dept);
                            }
                          }}
                          title={`Delete ${dept} department`}
                        >
                          <Trash2 size={13} />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex items-center justify-end gap-[10px] py-4 px-[22px] border-t border-[var(--border-light)] bg-[var(--slate-50)] mt-2">
            <div className="flex-1" />
            <button type="button" className="btn btn-primary" onClick={onClose}>
              <Check size={16} />
              <span>Done</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
