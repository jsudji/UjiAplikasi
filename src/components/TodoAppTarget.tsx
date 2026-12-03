import React, { useState } from 'react';
import {
  Check,
  Pencil,
  Trash2,
  Plus,
  Search,
  AlertTriangle,
  Eye,
  EyeOff,
  RotateCcw,
} from 'lucide-react';
import { TodoItem, TestMode, INITIAL_TODOS } from '../data/testingTemplates';

type FilterType = 'all' | 'active' | 'completed';

interface TodoAppTargetProps {
  mode: TestMode;
  todos: TodoItem[];
  setTodos: React.Dispatch<React.SetStateAction<TodoItem[]>>;
}

export const TodoAppTarget: React.FC<TodoAppTargetProps> = ({
  mode,
  todos,
  setTodos,
}) => {
  const [inputText, setInputText] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState<FilterType>('all');
  const [errorMsg, setErrorMsg] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingText, setEditingText] = useState('');
  const [showBugHints, setShowBugHints] = useState(false);

  const activeCount = todos.filter((t) => !t.completed).length;
  const completedCount = todos.filter((t) => t.completed).length;

  const filteredTodos = todos.filter((item) => {
    const matchesFilter =
      filter === 'all'
        ? true
        : filter === 'active'
          ? !item.completed
          : item.completed;
    const matchesSearch = item.title
      .toLowerCase()
      .includes(searchQuery.trim().toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const handleAddTodo = (e: React.FormEvent) => {
    e.preventDefault();

    if (mode === 'normal') {
      const cleaned = inputText.trim();
      if (cleaned.length === 0) {
        setErrorMsg('Nama tugas tidak boleh kosong atau hanya berisi spasi.');
        return;
      }
      if (cleaned.length > 100) {
        setErrorMsg('Panjang tugas maksimal 100 karakter.');
        return;
      }
      setErrorMsg('');
      const now = new Date();
      const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(
        now.getMinutes()
      ).padStart(2, '0')}`;
      setTodos((prev) => [
        {
          id: `task-${Date.now()}`,
          title: cleaned,
          completed: false,
          createdAt: timeStr,
        },
        ...prev,
      ]);
      setInputText('');
      return;
    }

    // Buggy mode: fails to trim spaces and ignores 100-char limit
    if (inputText.length === 0) {
      setErrorMsg('Nama tugas tidak boleh kosong.');
      return;
    }
    setErrorMsg('');
    const now = new Date();
    const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(
      now.getMinutes()
    ).padStart(2, '0')}`;
    setTodos((prev) => [
      {
        id: `task-${Date.now()}`,
        title: inputText,
        completed: false,
        createdAt: timeStr,
      },
      ...prev,
    ]);
    setInputText('');
  };

  const handleToggle = (id: string) => {
    setTodos((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  };

  const handleDelete = (id: string, filteredIndex: number) => {
    if (mode === 'normal') {
      setTodos((prev) => prev.filter((item) => item.id !== id));
      return;
    }

    // Buggy mode: deletes using filteredIndex on the full array when a filter is active
    if (filter !== 'all') {
      setTodos((prev) => prev.filter((_, idx) => idx !== filteredIndex));
    } else {
      setTodos((prev) => prev.filter((item) => item.id !== id));
    }
  };

  const handleStartEdit = (item: TodoItem) => {
    setEditingId(item.id);
    setEditingText(item.title);
    setErrorMsg('');
  };

  const handleSaveEdit = (id: string) => {
    const cleaned = mode === 'normal' ? editingText.trim() : editingText;
    if (cleaned.length === 0) {
      setErrorMsg('Tugas hasil ubahan tidak boleh kosong.');
      return;
    }
    if (mode === 'normal' && cleaned.length > 100) {
      setErrorMsg('Panjang tugas maksimal 100 karakter.');
      return;
    }
    setTodos((prev) =>
      prev.map((item) => (item.id === id ? { ...item, title: cleaned } : item))
    );
    setEditingId(null);
    setEditingText('');
    setErrorMsg('');
  };

  const handleClearCompleted = () => {
    if (mode === 'normal') {
      setTodos((prev) => prev.filter((item) => !item.completed));
      return;
    }
    // Buggy mode: inverted condition removes active tasks instead of completed ones
    setTodos((prev) => prev.filter((item) => item.completed));
  };

  const handleRestoreSample = () => {
    setTodos(INITIAL_TODOS);
    setErrorMsg('');
    setFilter('all');
    setSearchQuery('');
    setEditingId(null);
  };

  return (
    <div className="space-y-6">
      {mode === 'buggy' && (
        <div className="rounded-xl border border-amber-300 bg-amber-50/70 p-4 text-sm text-amber-950">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 font-medium">
              <AlertTriangle className="h-4 w-4 text-amber-700 shrink-0" />
              <span>Mode Latihan Bug Aktif: Temukan cacat tersembunyi menggunakan kasus uji.</span>
            </div>
            <button
              type="button"
              onClick={() => setShowBugHints((prev) => !prev)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-amber-300 bg-white px-3 py-1.5 text-xs font-medium text-amber-900 hover:bg-amber-100/60 transition-colors whitespace-nowrap shrink-0"
            >
              {showBugHints ? (
                <>
                  <EyeOff className="h-3.5 w-3.5" />
                  Sembunyikan Kunci Guru
                </>
              ) : (
                <>
                  <Eye className="h-3.5 w-3.5" />
                  Kunci Guru
                </>
              )}
            </button>
          </div>
          {showBugHints && (
            <ul className="mt-3 space-y-1.5 border-t border-amber-200 pt-3 text-xs text-amber-900 list-disc pl-5">
              <li>
                <strong>Bug 1 (Validasi Spasi & Batas):</strong> Input hanya spasi (&quot;   &quot;) lolos disimpan dan teks &gt; 100 karakter tidak ditolak.
              </li>
              <li>
                <strong>Bug 2 (Hapus Saat Difilter):</strong> Saat tab Aktif/Selesai dipilih, tombol Hapus memakai indeks array terfilter sehingga menghapus item yang keliru.
              </li>
              <li>
                <strong>Bug 3 (Hapus Selesai):</strong> Tombol &quot;Hapus Selesai&quot; keliru menyisakan tugas selesai dan membuang tugas aktif.
              </li>
            </ul>
          )}
        </div>
      )}

      {/* Add Task Form */}
      <form onSubmit={handleAddTodo} className="space-y-2">
        <label
          htmlFor="todo-input"
          className="block text-sm font-medium text-slate-700"
        >
          Tambah Tugas Baru
        </label>
        <div className="flex flex-col sm:flex-row gap-2.5">
          <div className="relative flex-1">
            <input
              id="todo-input"
              type="text"
              value={inputText}
              onChange={(e) => {
                setInputText(e.target.value);
                if (errorMsg) setErrorMsg('');
              }}
              placeholder="Contoh: Uji tombol hapus saat filter aktif..."
              className="w-full min-h-[42px] rounded-lg border border-slate-300 bg-white px-3.5 py-2 pr-16 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-600 focus:outline-none focus:ring-2 focus:ring-sky-600/20"
            />
            <span
              className={`pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 font-mono text-xs tabular-nums ${
                inputText.trim().length > 100
                  ? 'text-red-600 font-medium'
                  : 'text-slate-400'
              }`}
            >
              {inputText.length}/100
            </span>
          </div>
          <button
            type="submit"
            className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg bg-sky-600 px-5 py-2 text-sm font-semibold text-white hover:bg-sky-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 transition-colors whitespace-nowrap shrink-0"
          >
            <Plus className="h-4 w-4" />
            Tambah
          </button>
        </div>
        {errorMsg && (
          <p role="alert" className="text-xs font-medium text-red-600">
            {errorMsg}
          </p>
        )}
      </form>

      {/* Toolbar: Filter Tabs & Search */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-y border-slate-200 py-3">
        <div
          role="tablist"
          aria-label="Filter daftar tugas"
          className="inline-flex items-center gap-1 rounded-lg bg-slate-100 p-1 self-start"
        >
          {(
            [
              { id: 'all', label: 'Semua', count: todos.length },
              { id: 'active', label: 'Aktif', count: activeCount },
              { id: 'completed', label: 'Selesai', count: completedCount },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={filter === tab.id}
              onClick={() => setFilter(tab.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 tabular-nums ${
                filter === tab.id
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.label} ({tab.count})
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-56">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari tugas..."
            aria-label="Cari tugas"
            className="w-full min-h-[36px] rounded-lg border border-slate-200 bg-slate-50 pl-8 pr-3 py-1.5 text-xs text-slate-900 placeholder:text-slate-400 focus:border-sky-600 focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      {/* Task List */}
      <div className="divide-y divide-slate-200">
        {filteredTodos.length === 0 ? (
          <div className="py-10 text-center">
            <p className="text-sm font-medium text-slate-700">
              Tidak ada tugas yang ditampilkan
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Tambahkan tugas baru di atas atau ubah filter pencarian.
            </p>
          </div>
        ) : (
          filteredTodos.map((item, idx) => {
            const isEditing = editingId === item.id;
            return (
              <div
                key={item.id}
                className="flex items-center justify-between gap-3 py-3.5 group"
              >
                <div className="flex items-start gap-3 flex-1 min-w-0">
                  <button
                    type="button"
                    role="checkbox"
                    aria-checked={item.completed}
                    aria-label={
                      item.completed
                        ? `Batalkan selesai: ${item.title}`
                        : `Tandai selesai: ${item.title}`
                    }
                    onClick={() => handleToggle(item.id)}
                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 ${
                      item.completed
                        ? 'border-emerald-600 bg-emerald-600 text-white'
                        : 'border-slate-300 bg-white hover:border-sky-600'
                    }`}
                  >
                    {item.completed && <Check className="h-3.5 w-3.5 stroke-[2.5]" />}
                  </button>

                  {isEditing ? (
                    <div className="flex flex-1 items-center gap-2">
                      <input
                        type="text"
                        value={editingText}
                        onChange={(e) => setEditingText(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') handleSaveEdit(item.id);
                          if (e.key === 'Escape') setEditingId(null);
                        }}
                        aria-label="Ubah nama tugas"
                        autoFocus
                        className="flex-1 rounded-md border border-sky-600 px-2.5 py-1 text-sm text-slate-900 focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => handleSaveEdit(item.id)}
                        className="rounded-md bg-slate-900 px-3 py-1 text-xs font-medium text-white hover:bg-slate-800 whitespace-nowrap shrink-0"
                      >
                        Simpan
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditingId(null)}
                        className="rounded-md border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-600 hover:bg-slate-100 whitespace-nowrap shrink-0"
                      >
                        Batal
                      </button>
                    </div>
                  ) : (
                    <div className="min-w-0 flex-1">
                      <p
                        className={`text-sm break-words ${
                          item.completed
                            ? 'line-through text-slate-400'
                            : 'text-slate-800 font-medium'
                        }`}
                      >
                        {item.title === ' '.repeat(item.title.length) && item.title.length > 0
                          ? '(Tugas berisi spasi kosong)'
                          : item.title}
                      </p>
                      <div className="mt-0.5 flex items-center gap-2 text-xs text-slate-500 tabular-nums">
                        <span>{item.completed ? 'Selesai' : 'Aktif'}</span>
                        <span aria-hidden="true">·</span>
                        <span>Ditambahkan {item.createdAt}</span>
                      </div>
                    </div>
                  )}
                </div>

                {!isEditing && (
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleStartEdit(item)}
                      aria-label={`Ubah tugas ${item.title}`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-md text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-colors"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(item.id, idx)}
                      aria-label={`Hapus tugas ${item.title}`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-md text-slate-500 hover:bg-red-50 hover:text-red-600 transition-colors"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Footer Actions */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4 text-xs text-slate-600">
        <span className="tabular-nums font-medium">
          {activeCount} tugas tersisa · {completedCount} selesai
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleRestoreSample}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-medium text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Muat Contoh
          </button>
          <button
            type="button"
            onClick={handleClearCompleted}
            disabled={completedCount === 0}
            className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-white px-3 py-1.5 font-medium text-red-700 hover:bg-red-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0"
          >
            Hapus Selesai
          </button>
        </div>
      </div>
    </div>
  );
};
