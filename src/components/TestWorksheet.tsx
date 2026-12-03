import React, { useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  Circle,
  Plus,
  RotateCcw,
} from 'lucide-react';
import { TestCaseItem, TestStatus } from '../data/testingTemplates';

interface TestWorksheetProps {
  testCases: TestCaseItem[];
  onUpdateStatus: (id: string, status: TestStatus) => void;
  onUpdateActual: (id: string, actual: string) => void;
  onAddTestCase: (newCase: Omit<TestCaseItem, 'id' | 'code' | 'status' | 'actual'>) => void;
  onResetWorksheet: () => void;
}

export const TestWorksheet: React.FC<TestWorksheetProps> = ({
  testCases,
  onUpdateStatus,
  onUpdateActual,
  onAddTestCase,
  onResetWorksheet,
}) => {
  const [isAdding, setIsAdding] = useState(false);
  const [title, setTitle] = useState('');
  const [technique, setTechnique] = useState('Functional');
  const [steps, setSteps] = useState('');
  const [expected, setExpected] = useState('');
  const [formError, setFormError] = useState('');

  const passCount = testCases.filter((tc) => tc.status === 'pass').length;
  const failCount = testCases.filter((tc) => tc.status === 'fail').length;
  const pendingCount = testCases.filter((tc) => tc.status === 'pending').length;

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !steps.trim() || !expected.trim()) {
      setFormError('Judul, langkah uji, dan ekspektasi wajib diisi.');
      return;
    }
    onAddTestCase({
      title: title.trim(),
      technique,
      steps: steps.trim(),
      expected: expected.trim(),
    });
    setTitle('');
    setSteps('');
    setExpected('');
    setFormError('');
    setIsAdding(false);
  };

  return (
    <div className="space-y-5">
      {/* Unboxed Summary & Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600 tabular-nums">
          <span className="font-semibold text-slate-900">
            {testCases.length} Kasus Uji
          </span>
          <span aria-hidden="true">·</span>
          <span className="text-emerald-700 font-medium">{passCount} Lulus</span>
          <span aria-hidden="true">·</span>
          <span className="text-red-700 font-medium">{failCount} Gagal</span>
          <span aria-hidden="true">·</span>
          <span>{pendingCount} Belum Diuji</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsAdding((prev) => !prev)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-800 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
          >
            <Plus className="h-3.5 w-3.5" />
            Tambah Kasus
          </button>
          <button
            type="button"
            onClick={onResetWorksheet}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        </div>
      </div>

      {/* Add Custom Test Case Form */}
      {isAdding && (
        <form
          onSubmit={handleCreate}
          className="space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-slate-900">
              Buat Kasus Uji Baru
            </h3>
            <button
              type="button"
              onClick={() => setIsAdding(false)}
              className="text-xs font-medium text-slate-500 hover:text-slate-800"
            >
              Tutup
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Judul Pengujian
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Contoh: Uji karakter emoji pada tugas"
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 focus:border-sky-600 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Teknik Uji
              </label>
              <select
                value={technique}
                onChange={(e) => setTechnique(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs text-slate-900 focus:border-sky-600 focus:outline-none"
              >
                <option value="Functional">Functional</option>
                <option value="Boundary Value">Boundary Value</option>
                <option value="Negative Input">Negative Input</option>
                <option value="Equivalence">Equivalence</option>
                <option value="State Transition">State Transition</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              Langkah Pengujian
            </label>
            <input
              type="text"
              value={steps}
              onChange={(e) => setSteps(e.target.value)}
              placeholder="Apa yang dilakukan penguji..."
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 focus:border-sky-600 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              Hasil yang Diharapkan (Ekspektasi)
            </label>
            <input
              type="text"
              value={expected}
              onChange={(e) => setExpected(e.target.value)}
              placeholder="Respons aplikasi yang seharusnya..."
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 focus:border-sky-600 focus:outline-none"
            />
          </div>
          {formError && (
            <p className="text-xs font-medium text-red-600">{formError}</p>
          )}
          <div className="flex justify-end">
            <button
              type="submit"
              className="rounded-lg bg-sky-600 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-700 transition-colors whitespace-nowrap shrink-0"
            >
              Simpan Kasus Uji
            </button>
          </div>
        </form>
      )}

      {/* Test Cases List */}
      <div className="divide-y divide-slate-200">
        {testCases.map((tc) => (
          <div key={tc.id} className="py-4 first:pt-0 last:pb-0 space-y-2.5">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <span className="font-mono font-semibold text-slate-800 tabular-nums">
                    {tc.code}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{tc.technique}</span>
                </div>
                <h3 className="mt-1 text-sm font-semibold text-slate-900">
                  {tc.title}
                </h3>
              </div>

              <div className="flex items-center gap-1.5 text-xs font-medium shrink-0">
                {tc.status === 'pass' && (
                  <span className="inline-flex items-center gap-1 text-emerald-700">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Lulus
                  </span>
                )}
                {tc.status === 'fail' && (
                  <span className="inline-flex items-center gap-1 text-red-700">
                    <XCircle className="h-3.5 w-3.5" />
                    Gagal
                  </span>
                )}
                {tc.status === 'pending' && (
                  <span className="inline-flex items-center gap-1 text-slate-500">
                    <Circle className="h-3.5 w-3.5" />
                    Belum Diuji
                  </span>
                )}
              </div>
            </div>

            <div className="space-y-1 text-xs text-slate-600 leading-relaxed">
              <p>
                <span className="font-medium text-slate-800">Langkah:</span>{' '}
                {tc.steps}
              </p>
              <p>
                <span className="font-medium text-slate-800">Ekspektasi:</span>{' '}
                {tc.expected}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-2 pt-1">
              <div className="inline-flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    onUpdateStatus(tc.id, tc.status === 'pass' ? 'pending' : 'pass')
                  }
                  className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    tc.status === 'pass'
                      ? 'border-emerald-600 bg-emerald-600 text-white'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-emerald-600 hover:text-emerald-700'
                  }`}
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Lulus
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onUpdateStatus(tc.id, tc.status === 'fail' ? 'pending' : 'fail')
                  }
                  className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    tc.status === 'fail'
                      ? 'border-red-600 bg-red-600 text-white'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-red-600 hover:text-red-700'
                  }`}
                >
                  <XCircle className="h-3.5 w-3.5" />
                  Gagal
                </button>
              </div>

              <input
                type="text"
                value={tc.actual}
                onChange={(e) => onUpdateActual(tc.id, e.target.value)}
                placeholder="Catat hasil aktual atau bug yang ditemukan..."
                aria-label={`Catatan hasil aktual untuk ${tc.code}`}
                className="flex-1 min-h-[32px] rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs text-slate-800 placeholder:text-slate-400 focus:border-sky-600 focus:bg-white focus:outline-none"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
