import React from 'react';
import { X } from 'lucide-react';

interface TestingGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const TestingGuideModal: React.FC<TestingGuideModalProps> = ({
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="guide-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4"
    >
      <div className="flex max-h-[88vh] w-full max-w-3xl flex-col rounded-xl border border-slate-200 bg-white shadow-xl">
        <div className="flex items-center justify-between gap-4 border-b border-slate-200 px-6 py-4">
          <h2 id="guide-modal-title" className="text-lg font-bold text-slate-900">
            Panduan Singkat Latihan Pengujian &amp; Pemilihan Teknologi
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup panduan"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6 text-sm text-slate-700 leading-relaxed">
          <section className="space-y-2">
            <h3 className="text-base font-semibold text-slate-900">
              1. Mengapa Web (HTML, CSS, JS Murni) Lebih Cocok daripada C++ untuk Latihan Dasar?
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 space-y-1.5">
                <p className="font-semibold text-slate-900">
                  Web (HTML + CSS + JS Murni)
                </p>
                <ul className="list-disc pl-4 space-y-1 text-xs text-slate-600">
                  <li>Langsung berjalan di browser tanpa instalasi compiler.</li>
                  <li>Murid bisa langsung menguji antarmuka (tombol, form, pesan error, filter).</li>
                  <li>Inspeksi elemen dan error sangat mudah lewat Developer Tools (F12).</li>
                  <li>Cocok untuk latihan Black-Box Testing dan UI/UX Testing.</li>
                </ul>
              </div>
              <div className="rounded-lg border border-slate-200 bg-white p-4 space-y-1.5">
                <p className="font-semibold text-slate-900">
                  Bahasa C++ (Console / CLI)
                </p>
                <ul className="list-disc pl-4 space-y-1 text-xs text-slate-600">
                  <li>Lebih cocok jika fokus materi adalah logika algoritma &amp; unit test fungsi.</li>
                  <li>Harus dikompilasi ulang setiap kali ada perubahan kode.</li>
                  <li>Antarmuka standar berupa teks terminal sehingga kurang visual untuk murid pemula.</li>
                </ul>
              </div>
            </div>
          </section>

          <section className="space-y-2 border-t border-slate-200 pt-5">
            <h3 className="text-base font-semibold text-slate-900">
              2. Teknik Pengujian yang Bisa Dipraktikkan Murid
            </h3>
            <ul className="space-y-2 text-xs text-slate-600 list-disc pl-5">
              <li>
                <strong className="text-slate-900">Functional Testing:</strong> Memastikan fitur utama (Tambah, Tandai Selesai, Ubah, Hapus) berjalan sesuai alur normal.
              </li>
              <li>
                <strong className="text-slate-900">Negative Input Testing:</strong> Menguji input kosong, spasi saja, angka negatif, atau kode promo salah.
              </li>
              <li>
                <strong className="text-slate-900">Boundary Value Analysis:</strong> Menguji nilai tepat di batas aturan (contoh: panjang teks 100 vs 101 karakter, atau jumlah beli 4 vs 5 item).
              </li>
              <li>
                <strong className="text-slate-900">State &amp; Filter Testing:</strong> Menguji interaksi antar fitur, misalnya menghapus tugas saat tab filter Aktif sedang dipilih.
              </li>
            </ul>
          </section>

          <section className="space-y-2 border-t border-slate-200 pt-5">
            <h3 className="text-base font-semibold text-slate-900">
              3. Alur Praktikum di Kelas
            </h3>
            <ol className="space-y-1.5 text-xs text-slate-600 list-decimal pl-5">
              <li>Jalankan semua kasus uji pada <strong>Mode Normal</strong> untuk melihat perilaku aplikasi yang benar.</li>
              <li>Aktifkan <strong>Mode Latihan Bug</strong> di toolbar aplikasi target.</li>
              <li>Ulangi pengujian, tandai kasus uji yang gagal dengan tombol <strong>Gagal</strong>, lalu tulis temuan pada kolom catatan.</li>
              <li>Klik <strong>Ekspor Hasil Uji</strong> di kanan atas untuk mengunduh laporan CSV murid.</li>
            </ol>
          </section>
        </div>
      </div>
    </div>
  );
};
