import React, { useState } from 'react';
import { Calculator, AlertTriangle, Eye, EyeOff, RotateCcw } from 'lucide-react';
import { TestMode } from '../data/testingTemplates';

interface DiscountCalcTargetProps {
  mode: TestMode;
}

interface CalcResult {
  itemName: string;
  subtotal: number;
  bulkDiscount: number;
  promoDiscount: number;
  totalDiscount: number;
  finalTotal: number;
  appliedPromo: string | null;
}

const PROMO_CODES: Record<string, number> = {
  HEMAT10: 0.1,
  SISWA20: 0.2,
};

const formatRupiah = (value: number) => {
  return `Rp ${Math.round(value).toLocaleString('id-ID')}`;
};

export const DiscountCalcTarget: React.FC<DiscountCalcTargetProps> = ({
  mode,
}) => {
  const [itemName, setItemName] = useState('Buku Tulis');
  const [unitPrice, setUnitPrice] = useState('10000');
  const [quantity, setQuantity] = useState('3');
  const [promoCode, setPromoCode] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [result, setResult] = useState<CalcResult | null>(null);
  const [showBugHints, setShowBugHints] = useState(false);

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();

    const cleanedName = itemName.trim();
    const price = Number(unitPrice);
    const qty = Number(quantity);
    const rawPromo = promoCode.trim();
    const normalizedPromo =
      mode === 'normal' ? rawPromo.toUpperCase() : rawPromo;

    if (!cleanedName) {
      setErrorMsg('Nama barang wajib diisi.');
      setResult(null);
      return;
    }

    if (mode === 'normal') {
      if (!Number.isFinite(price) || price <= 0) {
        setErrorMsg('Harga satuan harus berupa angka lebih dari 0.');
        setResult(null);
        return;
      }
      if (!Number.isInteger(qty) || qty <= 0) {
        setErrorMsg('Jumlah beli harus berupa bilangan bulat minimal 1.');
        setResult(null);
        return;
      }
    } else {
      // Buggy mode: allows negative/zero price and decimal quantities
      if (Number.isNaN(price) || Number.isNaN(qty)) {
        setErrorMsg('Harga dan jumlah harus berupa angka.');
        setResult(null);
        return;
      }
    }

    if (normalizedPromo && !(normalizedPromo in PROMO_CODES)) {
      setErrorMsg(
        `Kode promo "${rawPromo}" tidak valid. Gunakan HEMAT10 atau SISWA20.`
      );
      setResult(null);
      return;
    }

    setErrorMsg('');
    const subtotal = price * qty;
    // Buggy mode: off-by-one boundary error (qty > 5 instead of qty >= 5)
    const qualifiesBulk = mode === 'normal' ? qty >= 5 : qty > 5;
    const bulkDiscount = qualifiesBulk ? subtotal * 0.05 : 0;
    const promoRate = normalizedPromo ? PROMO_CODES[normalizedPromo] : 0;
    const promoDiscount = subtotal * promoRate;
    const totalDiscount = bulkDiscount + promoDiscount;
    const finalTotal =
      mode === 'normal'
        ? Math.max(0, subtotal - totalDiscount)
        : subtotal - totalDiscount;

    setResult({
      itemName: cleanedName,
      subtotal,
      bulkDiscount,
      promoDiscount,
      totalDiscount,
      finalTotal,
      appliedPromo: normalizedPromo || null,
    });
  };

  const handleReset = () => {
    setItemName('Buku Tulis');
    setUnitPrice('10000');
    setQuantity('3');
    setPromoCode('');
    setErrorMsg('');
    setResult(null);
  };

  return (
    <div className="space-y-6">
      {mode === 'buggy' && (
        <div className="rounded-xl border border-amber-300 bg-amber-50/70 p-4 text-sm text-amber-950">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 font-medium">
              <AlertTriangle className="h-4 w-4 text-amber-700 shrink-0" />
              <span>Mode Latihan Bug Aktif: Uji nilai batas, angka negatif, dan huruf kecil.</span>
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
                <strong>Bug 1 (Validasi Negatif/Nol):</strong> Harga negatif atau jumlah 0 tetap dihitung sehingga total bayar menjadi minus.
              </li>
              <li>
                <strong>Bug 2 (Case-Sensitive):</strong> Kode promo &quot;hemat10&quot; huruf kecil ditolak karena tidak diubah ke huruf kapital.
              </li>
              <li>
                <strong>Bug 3 (Boundary Off-by-One):</strong> Diskon grosir 5% baru aktif di jumlah 6, padahal aturan spesifikasi minimal 5 item.
              </li>
            </ul>
          )}
        </div>
      )}

      <div className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-xs text-slate-600">
        <span className="font-semibold text-slate-800">Spesifikasi Aturan:</span>{' '}
        Diskon grosir 5% otomatis jika beli minimal 5 item. Kode promo aktif:{' '}
        <span className="font-mono font-medium text-slate-900">HEMAT10</span> (10%) dan{' '}
        <span className="font-mono font-medium text-slate-900">SISWA20</span> (20%).
      </div>

      <form onSubmit={handleCalculate} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label
              htmlFor="calc-item-name"
              className="block text-sm font-medium text-slate-700 mb-1.5"
            >
              Nama Barang
            </label>
            <input
              id="calc-item-name"
              type="text"
              value={itemName}
              onChange={(e) => setItemName(e.target.value)}
              placeholder="Contoh: Paket Alat Tulis"
              className="w-full min-h-[42px] rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-sky-600 focus:outline-none focus:ring-2 focus:ring-sky-600/20"
            />
          </div>

          <div>
            <label
              htmlFor="calc-unit-price"
              className="block text-sm font-medium text-slate-700 mb-1.5"
            >
              Harga Satuan (Rp)
            </label>
            <input
              id="calc-unit-price"
              type="number"
              step="any"
              value={unitPrice}
              onChange={(e) => setUnitPrice(e.target.value)}
              className="w-full min-h-[42px] rounded-lg border border-slate-300 bg-white px-3.5 py-2 font-mono text-sm tabular-nums text-slate-900 focus:border-sky-600 focus:outline-none focus:ring-2 focus:ring-sky-600/20"
            />
          </div>

          <div>
            <label
              htmlFor="calc-qty"
              className="block text-sm font-medium text-slate-700 mb-1.5"
            >
              Jumlah Beli
            </label>
            <input
              id="calc-qty"
              type="number"
              step="any"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              className="w-full min-h-[42px] rounded-lg border border-slate-300 bg-white px-3.5 py-2 font-mono text-sm tabular-nums text-slate-900 focus:border-sky-600 focus:outline-none focus:ring-2 focus:ring-sky-600/20"
            />
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor="calc-promo"
              className="block text-sm font-medium text-slate-700 mb-1.5"
            >
              Kode Promo (Opsional)
            </label>
            <input
              id="calc-promo"
              type="text"
              value={promoCode}
              onChange={(e) => setPromoCode(e.target.value)}
              placeholder="Contoh: HEMAT10 atau SISWA20"
              className="w-full min-h-[42px] rounded-lg border border-slate-300 bg-white px-3.5 py-2 font-mono text-sm text-slate-900 placeholder:font-sans focus:border-sky-600 focus:outline-none focus:ring-2 focus:ring-sky-600/20"
            />
          </div>
        </div>

        {errorMsg && (
          <p role="alert" className="text-xs font-medium text-red-600">
            {errorMsg}
          </p>
        )}

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <button
            type="submit"
            className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg bg-sky-600 px-5 py-2 text-sm font-semibold text-white hover:bg-sky-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 transition-colors whitespace-nowrap shrink-0"
          >
            <Calculator className="h-4 w-4" />
            Hitung Total Bayar
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset Input
          </button>
        </div>
      </form>

      {result && (
        <div className="border-t border-slate-200 pt-5 space-y-2.5 text-sm">
          <div className="flex items-center justify-between text-slate-600">
            <span>Barang</span>
            <span className="font-medium text-slate-900">{result.itemName}</span>
          </div>
          <div className="flex items-center justify-between text-slate-600">
            <span>Subtotal</span>
            <span className="font-mono tabular-nums text-slate-900">
              {formatRupiah(result.subtotal)}
            </span>
          </div>
          <div className="flex items-center justify-between text-slate-600">
            <span>Diskon Grosir (5%)</span>
            <span className="font-mono tabular-nums text-emerald-700">
              - {formatRupiah(result.bulkDiscount)}
            </span>
          </div>
          <div className="flex items-center justify-between text-slate-600">
            <span>
              Diskon Promo {result.appliedPromo ? `(${result.appliedPromo})` : ''}
            </span>
            <span className="font-mono tabular-nums text-emerald-700">
              - {formatRupiah(result.promoDiscount)}
            </span>
          </div>
          <div className="flex items-center justify-between border-t border-slate-200 pt-3 text-base font-bold text-slate-900">
            <span>Total Bayar</span>
            <span className="font-mono tabular-nums text-sky-700">
              {formatRupiah(result.finalTotal)}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
