import { useState, useEffect } from 'react';
import { Download, Bug, ShieldCheck } from 'lucide-react';
import {
  TargetAppId,
  TestMode,
  TestCaseItem,
  TestStatus,
  TodoItem,
  INITIAL_TODOS,
  INITIAL_TODO_TEST_CASES,
  INITIAL_DISCOUNT_TEST_CASES,
} from './data/testingTemplates';
import { TodoAppTarget } from './components/TodoAppTarget';
import { DiscountCalcTarget } from './components/DiscountCalcTarget';
import { TestWorksheet } from './components/TestWorksheet';
import { VanillaCodeModal } from './components/VanillaCodeModal';
import { TestingGuideModal } from './components/TestingGuideModal';

const STORAGE_KEY_TODOS = 'ujitugas_todos_v1';
const STORAGE_KEY_TC_TODO = 'ujitugas_tc_todo_v1';
const STORAGE_KEY_TC_DISC = 'ujitugas_tc_disc_v1';

function loadStored<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [activeApp, setActiveApp] = useState<TargetAppId>('todo');
  const [testMode, setTestMode] = useState<TestMode>('normal');

  const [todos, setTodos] = useState<TodoItem[]>(() =>
    loadStored(STORAGE_KEY_TODOS, INITIAL_TODOS)
  );
  const [todoCases, setTodoCases] = useState<TestCaseItem[]>(() =>
    loadStored(STORAGE_KEY_TC_TODO, INITIAL_TODO_TEST_CASES)
  );
  const [discountCases, setDiscountCases] = useState<TestCaseItem[]>(() =>
    loadStored(STORAGE_KEY_TC_DISC, INITIAL_DISCOUNT_TEST_CASES)
  );

  const [isCodeModalOpen, setIsCodeModalOpen] = useState(false);
  const [isGuideModalOpen, setIsGuideModalOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_TODOS, JSON.stringify(todos));
    } catch {
      // Ignore storage quota errors
    }
  }, [todos]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_TC_TODO, JSON.stringify(todoCases));
    } catch {
      // Ignore storage quota errors
    }
  }, [todoCases]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_TC_DISC, JSON.stringify(discountCases));
    } catch {
      // Ignore storage quota errors
    }
  }, [discountCases]);

  const activeTestCases = activeApp === 'todo' ? todoCases : discountCases;
  const setActiveTestCases =
    activeApp === 'todo' ? setTodoCases : setDiscountCases;

  const handleUpdateStatus = (id: string, status: TestStatus) => {
    setActiveTestCases((prev) =>
      prev.map((tc) => (tc.id === id ? { ...tc, status } : tc))
    );
  };

  const handleUpdateActual = (id: string, actual: string) => {
    setActiveTestCases((prev) =>
      prev.map((tc) => (tc.id === id ? { ...tc, actual } : tc))
    );
  };

  const handleAddTestCase = (
    newCase: Omit<TestCaseItem, 'id' | 'code' | 'status' | 'actual'>
  ) => {
    setActiveTestCases((prev) => {
      const nextNum = String(prev.length + 1).padStart(2, '0');
      return [
        ...prev,
        {
          id: `tc-custom-${Date.now()}`,
          code: `TC-${nextNum}`,
          title: newCase.title,
          technique: newCase.technique,
          steps: newCase.steps,
          expected: newCase.expected,
          actual: '',
          status: 'pending',
        },
      ];
    });
  };

  const handleResetWorksheet = () => {
    if (activeApp === 'todo') {
      setTodoCases(INITIAL_TODO_TEST_CASES);
    } else {
      setDiscountCases(INITIAL_DISCOUNT_TEST_CASES);
    }
  };

  const handleResetAll = () => {
    setTodos(INITIAL_TODOS);
    setTodoCases(INITIAL_TODO_TEST_CASES);
    setDiscountCases(INITIAL_DISCOUNT_TEST_CASES);
    setTestMode('normal');
  };

  const handleExportCsv = () => {
    const statusLabel: Record<TestStatus, string> = {
      pass: 'Lulus',
      fail: 'Gagal',
      pending: 'Belum Diuji',
    };

    const escapeCsv = (val: string) =>
      `"${val.replace(/"/g, '""')}"`;

    const headers = [
      'Kode',
      'Judul Pengujian',
      'Teknik',
      'Langkah Pengujian',
      'Ekspektasi',
      'Status',
      'Hasil Aktual / Catatan',
      'Mode Aplikasi',
    ];

    const rows = activeTestCases.map((tc) => [
      escapeCsv(tc.code),
      escapeCsv(tc.title),
      escapeCsv(tc.technique),
      escapeCsv(tc.steps),
      escapeCsv(tc.expected),
      escapeCsv(statusLabel[tc.status]),
      escapeCsv(tc.actual || '-'),
      escapeCsv(testMode === 'normal' ? 'Mode Normal' : 'Mode Latihan Bug'),
    ]);

    const csvContent =
      '\uFEFF' + [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download =
      activeApp === 'todo'
        ? 'laporan-uji-daftar-tugas.csv'
        : 'laporan-uji-kalkulator-diskon.csv';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Three-Zone Top Bar Contract */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-xs">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 py-3.5">
          {/* Zone 1: Single-element Brand Wordmark */}
          <a
            href="#ruang-uji"
            className="text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            UjiTugas
          </a>

          {/* Zone 2: Clean Single-Line Nav Links */}
          <nav
            aria-label="Navigasi utama"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
          >
            <a
              href="#ruang-uji"
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              Ruang Uji
            </a>
            <button
              type="button"
              onClick={() => setIsCodeModalOpen(true)}
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              Kode HTML Murni
            </button>
            <button
              type="button"
              onClick={() => setIsGuideModalOpen(true)}
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              Panduan Uji
            </button>
            <button
              type="button"
              onClick={handleResetAll}
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              Reset Data
            </button>
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={handleExportCsv}
              className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              <Download className="h-3.5 w-3.5" />
              Ekspor Hasil Uji
            </button>
          </div>
        </div>
      </header>

      <main id="ruang-uji" className="flex-1 mx-auto w-full max-w-7xl px-4 sm:px-6 py-8 space-y-6">
        {/* Compact Intro & Workspace Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <div className="space-y-2 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <span>Laboratorium Pengujian Perangkat Lunak</span>
              <span aria-hidden="true">·</span>
              <span>Black-Box &amp; Boundary Testing</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
              Latihan Pengujian Aplikasi Sederhana untuk Murid
            </h1>
            <p className="text-sm text-slate-600 leading-relaxed">
              Pilih aplikasi target di sebelah kiri untuk diuji, lalu catat status lulus atau gagal pada lembar kasus uji di sebelah kanan.
            </p>
          </div>

          {/* Mobile Quick Actions for Hidden Nav Items */}
          <div className="flex md:hidden flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setIsCodeModalOpen(true)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 whitespace-nowrap shrink-0"
            >
              Kode HTML Murni
            </button>
            <button
              type="button"
              onClick={() => setIsGuideModalOpen(true)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 whitespace-nowrap shrink-0"
            >
              Panduan Uji
            </button>
          </div>
        </div>

        {/* Workspace Toolbar: Target App Selector & Practice Mode Toggle */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-y border-slate-200 py-3.5">
          <div className="flex items-center gap-3">
            <span className="text-xs font-semibold text-slate-500 whitespace-nowrap shrink-0">
              Aplikasi Target:
            </span>
            <div className="inline-flex items-center gap-1 rounded-lg bg-slate-200/70 p-1">
              <button
                type="button"
                onClick={() => setActiveApp('todo')}
                className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  activeApp === 'todo'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                1. Daftar Tugas
              </button>
              <button
                type="button"
                onClick={() => setActiveApp('discount')}
                className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  activeApp === 'discount'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                2. Kalkulator Diskon
              </button>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs font-semibold text-slate-500 whitespace-nowrap shrink-0">
              Kondisi Sistem:
            </span>
            <div className="inline-flex items-center gap-1 rounded-lg bg-slate-200/70 p-1">
              <button
                type="button"
                onClick={() => setTestMode('normal')}
                className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  testMode === 'normal'
                    ? 'bg-white text-emerald-700 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <ShieldCheck className="h-3.5 w-3.5" />
                Mode Normal
              </button>
              <button
                type="button"
                onClick={() => setTestMode('buggy')}
                className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  testMode === 'buggy'
                    ? 'bg-amber-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Bug className="h-3.5 w-3.5" />
                Mode Latihan Bug
              </button>
            </div>
          </div>
        </div>

        {/* Two-Zone Sandbox Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Zone: Interactive Application Under Test */}
          <section
            aria-label="Aplikasi target pengujian"
            className="lg:col-span-7 rounded-xl border border-slate-200 bg-white p-6"
          >
            <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-4">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  {activeApp === 'todo'
                    ? 'Pencatat Daftar Tugas'
                    : 'Kalkulator Diskon Kasir'}
                </h2>
                <p className="mt-0.5 text-xs text-slate-500">
                  {activeApp === 'todo'
                    ? 'Fitur: tambah, ubah, tandai selesai, filter status, dan hapus tugas.'
                    : 'Fitur: hitung subtotal, diskon grosir otomatis, dan validasi kode promo.'}
                </p>
              </div>
              <span
                className={`text-xs font-semibold ${
                  testMode === 'normal' ? 'text-emerald-700' : 'text-amber-700'
                }`}
              >
                {testMode === 'normal' ? 'Versi Stabil' : 'Versi Mengandung Bug'}
              </span>
            </div>

            {activeApp === 'todo' ? (
              <TodoAppTarget mode={testMode} todos={todos} setTodos={setTodos} />
            ) : (
              <DiscountCalcTarget mode={testMode} />
            )}
          </section>

          {/* Right Zone: Student Test Case Worksheet */}
          <section
            aria-label="Lembar kasus uji murid"
            className="lg:col-span-5 rounded-xl border border-slate-200 bg-white p-6"
          >
            <div className="mb-4">
              <h2 className="text-lg font-bold text-slate-900">
                Lembar Kasus Uji Murid
              </h2>
              <p className="mt-0.5 text-xs text-slate-500">
                Uji setiap skenario pada aplikasi di samping, lalu tandai Lulus atau Gagal.
              </p>
            </div>

            <TestWorksheet
              testCases={activeTestCases}
              onUpdateStatus={handleUpdateStatus}
              onUpdateActual={handleUpdateActual}
              onAddTestCase={handleAddTestCase}
              onResetWorksheet={handleResetWorksheet}
            />
          </section>
        </div>
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 sm:px-6 py-4 text-xs text-slate-500">
          <span>UjiTugas · Media Praktik Pengujian Perangkat Lunak</span>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setIsCodeModalOpen(true)}
              className="hover:text-slate-900 transition-colors"
            >
              Lihat Kode HTML/CSS/JS Murni
            </button>
            <button
              type="button"
              onClick={() => setIsGuideModalOpen(true)}
              className="hover:text-slate-900 transition-colors"
            >
              Perbandingan Web vs C++
            </button>
          </div>
        </div>
      </footer>

      <VanillaCodeModal
        isOpen={isCodeModalOpen}
        onClose={() => setIsCodeModalOpen(false)}
        activeApp={activeApp}
      />
      <TestingGuideModal
        isOpen={isGuideModalOpen}
        onClose={() => setIsGuideModalOpen(false)}
      />
    </div>
  );
}
