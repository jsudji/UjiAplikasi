import React, { useState, useEffect } from 'react';
import { X, Copy, Check, Download } from 'lucide-react';
import {
  TargetAppId,
  VANILLA_TODO_HTML,
  VANILLA_DISCOUNT_HTML,
} from '../data/testingTemplates';

interface VanillaCodeModalProps {
  isOpen: boolean;
  onClose: () => void;
  activeApp: TargetAppId;
}

export const VanillaCodeModal: React.FC<VanillaCodeModalProps> = ({
  isOpen,
  onClose,
  activeApp,
}) => {
  const [selectedCodeApp, setSelectedCodeApp] = useState<TargetAppId>(activeApp);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setSelectedCodeApp(activeApp);
    }
  }, [isOpen, activeApp]);

  if (!isOpen) return null;

  const htmlCode =
    selectedCodeApp === 'todo' ? VANILLA_TODO_HTML : VANILLA_DISCOUNT_HTML;
  const filename =
    selectedCodeApp === 'todo'
      ? 'daftar-tugas-murni.html'
      : 'kalkulator-diskon-murni.html';

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(htmlCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  const handleDownload = () => {
    const blob = new Blob([htmlCode], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="vanilla-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4"
    >
      <div className="flex max-h-[88vh] w-full max-w-4xl flex-col rounded-xl border border-slate-200 bg-white shadow-xl">
        <div className="flex items-center justify-between gap-4 border-b border-slate-200 px-6 py-4">
          <div>
            <h2
              id="vanilla-modal-title"
              className="text-lg font-bold text-slate-900"
            >
              Kode Sumber HTML, CSS &amp; JavaScript Murni
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              Satu file mandiri tanpa framework. Simpan sebagai .html lalu buka langsung di browser.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup modal kode sumber"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-6 py-3">
          <div className="inline-flex items-center gap-1 rounded-lg bg-slate-200/70 p-1">
            <button
              type="button"
              onClick={() => setSelectedCodeApp('todo')}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                selectedCodeApp === 'todo'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Daftar Tugas (.html)
            </button>
            <button
              type="button"
              onClick={() => setSelectedCodeApp('discount')}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                selectedCodeApp === 'discount'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Kalkulator Diskon (.html)
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-800 hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600" />
                  Tersalin
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  Salin Kode
                </>
              )}
            </button>
            <button
              type="button"
              onClick={handleDownload}
              className="inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-sky-700 transition-colors whitespace-nowrap shrink-0"
            >
              <Download className="h-3.5 w-3.5" />
              Unduh {filename}
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-auto bg-slate-950 p-5">
          <pre className="font-mono text-xs leading-relaxed text-slate-200">
            <code>{htmlCode}</code>
          </pre>
        </div>
      </div>
    </div>
  );
};
