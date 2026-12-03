export type TargetAppId = 'todo' | 'discount';
export type TestMode = 'normal' | 'buggy';
export type TestStatus = 'pending' | 'pass' | 'fail';

export interface TodoItem {
  id: string;
  title: string;
  completed: boolean;
  createdAt: string;
}

export interface TestCaseItem {
  id: string;
  code: string;
  title: string;
  technique: string;
  steps: string;
  expected: string;
  actual: string;
  status: TestStatus;
}

export const INITIAL_TODOS: TodoItem[] = [
  {
    id: 'task-1',
    title: 'Membaca modul dasar Black-Box Testing',
    completed: true,
    createdAt: '08:15',
  },
  {
    id: 'task-2',
    title: 'Menyiapkan skenario uji input kosong dan spasi',
    completed: false,
    createdAt: '08:30',
  },
  {
    id: 'task-3',
    title: 'Mencatat hasil pengujian pada lembar kerja',
    completed: false,
    createdAt: '08:45',
  },
];

export const INITIAL_TODO_TEST_CASES: TestCaseItem[] = [
  {
    id: 'tc-todo-1',
    code: 'TC-01',
    title: 'Tambah tugas baru dengan teks valid',
    technique: 'Functional',
    steps: 'Ketik "Belajar uji aplikasi" lalu klik Tambah.',
    expected: 'Tugas muncul di daftar dengan status belum selesai dan penghitung bertambah.',
    actual: '',
    status: 'pending',
  },
  {
    id: 'tc-todo-2',
    code: 'TC-02',
    title: 'Validasi input kosong atau hanya spasi',
    technique: 'Negative Input',
    steps: 'Kosongkan kolom atau isi 3 spasi ("   "), lalu klik Tambah.',
    expected: 'Sistem menolak penambahan tugas dan menampilkan pesan peringatan yang jelas.',
    actual: '',
    status: 'pending',
  },
  {
    id: 'tc-todo-3',
    code: 'TC-03',
    title: 'Tandai tugas selesai dan batal selesai',
    technique: 'State Transition',
    steps: 'Klik kotak centang pada salah satu tugas aktif, lalu klik lagi.',
    expected: 'Teks tugas tercoret saat selesai, penghitung tugas aktif berkurang, lalu kembali normal saat dibatalkan.',
    actual: '',
    status: 'pending',
  },
  {
    id: 'tc-todo-4',
    code: 'TC-04',
    title: 'Hapus tugas saat filter Aktif sedang dipilih',
    technique: 'Integration',
    steps: 'Pilih tab filter "Aktif", lalu klik tombol Hapus pada salah satu tugas.',
    expected: 'Tugas yang dipilih benar-benar terhapus (bukan tugas lain) dan daftar tetap rapi.',
    actual: '',
    status: 'pending',
  },
  {
    id: 'tc-todo-5',
    code: 'TC-05',
    title: 'Batas maksimum panjang teks tugas (100 karakter)',
    technique: 'Boundary Value',
    steps: 'Masukkan teks lebih dari 100 karakter lalu coba simpan.',
    expected: 'Input dibatasi atau menampilkan peringatan batas 100 karakter.',
    actual: '',
    status: 'pending',
  },
  {
    id: 'tc-todo-6',
    code: 'TC-06',
    title: 'Hapus semua tugas yang sudah selesai',
    technique: 'Functional',
    steps: 'Pastikan ada tugas aktif dan selesai, lalu klik "Hapus Selesai".',
    expected: 'Hanya tugas berstatus selesai yang terhapus; tugas aktif tetap aman.',
    actual: '',
    status: 'pending',
  },
];

export const INITIAL_DISCOUNT_TEST_CASES: TestCaseItem[] = [
  {
    id: 'tc-disc-1',
    code: 'TC-01',
    title: 'Hitung belanja normal tanpa kode promo',
    technique: 'Functional',
    steps: 'Isi Nama "Buku Tulis", Harga 10000, Jumlah 3, Promo kosong, klik Hitung.',
    expected: 'Subtotal Rp 30.000, Diskon Rp 0, Total Bayar Rp 30.000.',
    actual: '',
    status: 'pending',
  },
  {
    id: 'tc-disc-2',
    code: 'TC-02',
    title: 'Validasi harga atau jumlah bernilai 0 atau negatif',
    technique: 'Boundary Value',
    steps: 'Masukkan Harga -5000 atau Jumlah 0, lalu klik Hitung.',
    expected: 'Sistem menolak perhitungan dan menampilkan pesan error input tidak valid.',
    actual: '',
    status: 'pending',
  },
  {
    id: 'tc-disc-3',
    code: 'TC-03',
    title: 'Kode promo huruf kecil vs huruf besar',
    technique: 'Equivalence',
    steps: 'Masukkan kode promo "hemat10" (huruf kecil) dengan subtotal Rp 100.000.',
    expected: 'Sistem mengenali kode promo (case-insensitive) dan memberi diskon 10% (Rp 10.000).',
    actual: '',
    status: 'pending',
  },
  {
    id: 'tc-disc-4',
    code: 'TC-04',
    title: 'Diskon grosir otomatis (minimal 5 item)',
    technique: 'Boundary Value',
    steps: 'Uji Jumlah = 4 lalu uji Jumlah = 5 dengan harga satuan Rp 20.000 tanpa promo.',
    expected: 'Jumlah 4 tidak mendapat diskon grosir; Jumlah 5 mendapat diskon grosir 5%.',
    actual: '',
    status: 'pending',
  },
  {
    id: 'tc-disc-5',
    code: 'TC-05',
    title: 'Kode promo tidak terdaftar',
    technique: 'Negative Input',
    steps: 'Masukkan kode promo "GRATIS99", klik Hitung.',
    expected: 'Menampilkan keterangan bahwa kode promo tidak valid dan diskon tetap Rp 0.',
    actual: '',
    status: 'pending',
  },
];

export const VANILLA_TODO_HTML = `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Daftar Tugas Sederhana — Latihan Pengujian</title>
  <style>
    /* CSS Murni yang mudah dibaca oleh murid */
    * {
      box-sizing: border-box;
      font-family: system-ui, -apple-system, sans-serif;
    }
    body {
      margin: 0;
      padding: 32px 16px;
      background-color: #f8fafc;
      color: #0f172a;
    }
    .container {
      max-width: 560px;
      margin: 0 auto;
      background: #ffffff;
      border: 1px solid #e2e8f0;
      border-radius: 12px;
      padding: 24px;
    }
    h1 {
      margin: 0 0 6px;
      font-size: 22px;
    }
    .subtitle {
      margin: 0 0 20px;
      font-size: 14px;
      color: #64748b;
    }
    .form-row {
      display: flex;
      gap: 8px;
      margin-bottom: 8px;
    }
    input[type="text"] {
      flex: 1;
      padding: 10px 12px;
      border: 1px solid #cbd5e1;
      border-radius: 8px;
      font-size: 14px;
    }
    button {
      padding: 10px 16px;
      border: none;
      border-radius: 8px;
      background-color: #0284c7;
      color: #ffffff;
      font-weight: 600;
      cursor: pointer;
    }
    button:hover {
      background-color: #0369a1;
    }
    .error-msg {
      color: #dc2626;
      font-size: 13px;
      min-height: 20px;
      margin-bottom: 12px;
    }
    .toolbar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 12px;
      font-size: 13px;
      color: #475569;
    }
    .filters {
      display: flex;
      gap: 6px;
    }
    .filter-btn {
      background: #f1f5f9;
      color: #334155;
      padding: 6px 10px;
      font-size: 12px;
    }
    .filter-btn.active {
      background: #0f172a;
      color: #ffffff;
    }
    ul {
      list-style: none;
      padding: 0;
      margin: 0;
    }
    li {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 10px 0;
      border-top: 1px solid #e2e8f0;
      gap: 10px;
    }
    .task-label {
      display: flex;
      align-items: center;
      gap: 10px;
      flex: 1;
      cursor: pointer;
    }
    .task-text.done {
      text-decoration: line-through;
      color: #94a3b8;
    }
    .delete-btn {
      background: #fee2e2;
      color: #b91c1c;
      padding: 6px 10px;
      font-size: 12px;
    }
    .delete-btn:hover {
      background: #fecaca;
    }
  </style>
</head>
<body>
  <main class="container">
    <h1>Pencatat Daftar Tugas</h1>
    <p class="subtitle">Versi HTML, CSS, dan JavaScript murni untuk latihan pengujian.</p>

    <form id="todo-form" class="form-row">
      <input
        id="task-input"
        type="text"
        placeholder="Tulis tugas baru (maks. 100 karakter)..."
        autocomplete="off"
      />
      <button type="submit">Tambah</button>
    </form>
    <div id="error-box" class="error-msg" role="alert"></div>

    <div class="toolbar">
      <span id="counter">0 tugas aktif</span>
      <div class="filters">
        <button type="button" class="filter-btn active" data-filter="all">Semua</button>
        <button type="button" class="filter-btn" data-filter="active">Aktif</button>
        <button type="button" class="filter-btn" data-filter="done">Selesai</button>
      </div>
    </div>

    <ul id="task-list"></ul>
  </main>

  <script>
    // State aplikasi sederhana menggunakan array objek
    let tasks = [
      { id: 1, text: "Membaca panduan Black-Box Testing", done: false },
      { id: 2, text: "Menguji tombol tambah dengan input kosong", done: true }
    ];
    let currentFilter = "all";

    const form = document.getElementById("todo-form");
    const input = document.getElementById("task-input");
    const errorBox = document.getElementById("error-box");
    const listEl = document.getElementById("task-list");
    const counterEl = document.getElementById("counter");
    const filterButtons = document.querySelectorAll(".filter-btn");

    // Fungsi merender ulang daftar tugas ke DOM
    function renderTasks() {
      listEl.innerHTML = "";

      const filtered = tasks.filter((t) => {
        if (currentFilter === "active") return !t.done;
        if (currentFilter === "done") return t.done;
        return true;
      });

      const activeCount = tasks.filter((t) => !t.done).length;
      counterEl.textContent = activeCount + " tugas aktif";

      if (filtered.length === 0) {
        const empty = document.createElement("li");
        empty.textContent = "Tidak ada tugas pada filter ini.";
        empty.style.color = "#64748b";
        empty.style.fontSize = "14px";
        listEl.appendChild(empty);
        return;
      }

      filtered.forEach((task) => {
        const li = document.createElement("li");

        const label = document.createElement("label");
        label.className = "task-label";

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.done;
        checkbox.addEventListener("change", () => toggleTask(task.id));

        const span = document.createElement("span");
        span.className = "task-text" + (task.done ? " done" : "");
        span.textContent = task.text;

        label.appendChild(checkbox);
        label.appendChild(span);

        const delBtn = document.createElement("button");
        delBtn.type = "button";
        delBtn.className = "delete-btn";
        delBtn.textContent = "Hapus";
        delBtn.addEventListener("click", () => deleteTask(task.id));

        li.appendChild(label);
        li.appendChild(delBtn);
        listEl.appendChild(li);
      });
    }

    // Tambah tugas dengan validasi input
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const text = input.value.trim();

      if (text.length === 0) {
        errorBox.textContent = "Nama tugas tidak boleh kosong atau hanya spasi.";
        return;
      }
      if (text.length > 100) {
        errorBox.textContent = "Maksimal 100 karakter.";
        return;
      }

      errorBox.textContent = "";
      tasks.unshift({ id: Date.now(), text: text, done: false });
      input.value = "";
      renderTasks();
    });

    function toggleTask(id) {
      tasks = tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t));
      renderTasks();
    }

    function deleteTask(id) {
      tasks = tasks.filter((t) => t.id !== id);
      renderTasks();
    }

    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        filterButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        currentFilter = btn.dataset.filter;
        renderTasks();
      });
    });

    renderTasks();
  </script>
</body>
</html>`;

export const VANILLA_DISCOUNT_HTML = `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Kalkulator Diskon Sederhana — Latihan Pengujian</title>
  <style>
    * {
      box-sizing: border-box;
      font-family: system-ui, -apple-system, sans-serif;
    }
    body {
      margin: 0;
      padding: 32px 16px;
      background-color: #f8fafc;
      color: #0f172a;
    }
    .container {
      max-width: 480px;
      margin: 0 auto;
      background: #ffffff;
      border: 1px solid #e2e8f0;
      border-radius: 12px;
      padding: 24px;
    }
    h1 {
      margin: 0 0 6px;
      font-size: 22px;
    }
    .subtitle {
      margin: 0 0 20px;
      font-size: 14px;
      color: #64748b;
    }
    .field {
      margin-bottom: 14px;
    }
    label {
      display: block;
      font-size: 13px;
      font-weight: 600;
      margin-bottom: 6px;
    }
    input {
      width: 100%;
      padding: 10px 12px;
      border: 1px solid #cbd5e1;
      border-radius: 8px;
      font-size: 14px;
    }
    button {
      width: 100%;
      padding: 11px 16px;
      border: none;
      border-radius: 8px;
      background-color: #0284c7;
      color: #ffffff;
      font-weight: 600;
      cursor: pointer;
    }
    .error-msg {
      color: #dc2626;
      font-size: 13px;
      margin-top: 10px;
    }
    .result-box {
      margin-top: 20px;
      padding-top: 16px;
      border-top: 1px solid #e2e8f0;
      font-size: 14px;
    }
    .row {
      display: flex;
      justify-content: space-between;
      margin-bottom: 8px;
    }
    .total {
      font-weight: 700;
      font-size: 16px;
    }
  </style>
</head>
<body>
  <main class="container">
    <h1>Kalkulator Diskon Kasir</h1>
    <p class="subtitle">Kode promo: HEMAT10 (10%) atau SISWA20 (20%). Beli >= 5 item dapat diskon grosir 5%.</p>

    <form id="calc-form">
      <div class="field">
        <label for="item-name">Nama Barang</label>
        <input id="item-name" type="text" placeholder="Contoh: Buku Tulis" required />
      </div>
      <div class="field">
        <label for="unit-price">Harga Satuan (Rp)</label>
        <input id="unit-price" type="number" placeholder="10000" required />
      </div>
      <div class="field">
        <label for="qty">Jumlah Beli</label>
        <input id="qty" type="number" placeholder="1" required />
      </div>
      <div class="field">
        <label for="promo">Kode Promo (Opsional)</label>
        <input id="promo" type="text" placeholder="HEMAT10 atau SISWA20" />
      </div>
      <button type="submit">Hitung Total Bayar</button>
    </form>

    <div id="error-box" class="error-msg" role="alert"></div>

    <div id="result-box" class="result-box" hidden>
      <div class="row"><span>Subtotal</span><span id="out-subtotal">Rp 0</span></div>
      <div class="row"><span>Total Diskon</span><span id="out-discount">Rp 0</span></div>
      <div class="row total"><span>Total Bayar</span><span id="out-total">Rp 0</span></div>
    </div>
  </main>

  <script>
    const PROMOS = { HEMAT10: 0.1, SISWA20: 0.2 };
    const formatRp = (n) => "Rp " + Math.round(n).toLocaleString("id-ID");

    document.getElementById("calc-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("item-name").value.trim();
      const price = Number(document.getElementById("unit-price").value);
      const qty = Number(document.getElementById("qty").value);
      const promoCode = document.getElementById("promo").value.trim().toUpperCase();
      const errorBox = document.getElementById("error-box");
      const resultBox = document.getElementById("result-box");

      if (!name) {
        errorBox.textContent = "Nama barang wajib diisi.";
        resultBox.hidden = true;
        return;
      }
      if (!Number.isFinite(price) || price <= 0) {
        errorBox.textContent = "Harga satuan harus lebih besar dari 0.";
        resultBox.hidden = true;
        return;
      }
      if (!Number.isInteger(qty) || qty <= 0) {
        errorBox.textContent = "Jumlah beli harus bilangan bulat minimal 1.";
        resultBox.hidden = true;
        return;
      }
      if (promoCode && !(promoCode in PROMOS)) {
        errorBox.textContent = "Kode promo tidak dikenali.";
        resultBox.hidden = true;
        return;
      }

      errorBox.textContent = "";
      const subtotal = price * qty;
      const bulkRate = qty >= 5 ? 0.05 : 0;
      const promoRate = promoCode ? PROMOS[promoCode] : 0;
      const discount = subtotal * (bulkRate + promoRate);
      const total = Math.max(0, subtotal - discount);

      document.getElementById("out-subtotal").textContent = formatRp(subtotal);
      document.getElementById("out-discount").textContent = "- " + formatRp(discount);
      document.getElementById("out-total").textContent = formatRp(total);
      resultBox.hidden = false;
    });
  </script>
</body>
</html>`;
