import { c as createComponent } from './astro-component_BUtl5qcv.mjs';
import 'piccolore';
import { y as renderComponent, D as renderTemplate, v as maybeRenderHead } from './entrypoint_BltK55eS.mjs';
import { $ as $$BaseLayout } from './BaseLayout_EOcBk0V0.mjs';

var __freeze = Object.freeze;
var __defProp = Object.defineProperty;
var __template = (cooked, raw) => __freeze(__defProp(cooked, "raw", { value: __freeze(raw || cooked.slice()) }));
var _a;
const $$Admin = createComponent(async ($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, { "title": "Admin Products", "description": "Panel admin untuk mengelola produk souvenir kantor.", "hideNavbar": true }, { "default": async ($$result2) => renderTemplate(_a || (_a = __template([" ", `<section class="min-h-screen bg-slate-950 py-10"> <div class="container mx-auto px-4 sm:px-6 lg:px-8"> <div class="grid gap-8 xl:grid-cols-[280px_1fr]"> <aside class="rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-xl shadow-slate-950/40"> <div class="mb-8"> <p class="text-xs uppercase tracking-[0.35em] text-sky-400">Admin</p> <h2 class="mt-3 text-3xl font-bold text-white">Panel Kontrol</h2> <p class="mt-3 text-sm text-slate-400">Navigasi cepat untuk mengelola produk katalog dan pengaturan.</p> </div> <nav class="space-y-2"> <a href="#product-form" class="block rounded-2xl px-4 py-3 text-sm font-medium text-slate-200 transition hover:bg-slate-800">Form Produk</a> <a href="#product-list" class="block rounded-2xl px-4 py-3 text-sm font-medium text-slate-200 transition hover:bg-slate-800">Daftar Produk</a> </nav> <div class="mt-10 rounded-3xl border border-slate-800 bg-slate-950 p-5"> <h3 class="text-sm font-semibold uppercase tracking-[0.3em] text-slate-400">Status Server</h3> <p class="mt-3 text-sm text-slate-300">API produk menggunakan MySQL dengan database \`souvenir_db\`.</p> <p class="mt-3 text-sm text-slate-300">Akses admin langsung melalui <code class="rounded bg-slate-800 px-2 py-1 text-slate-200">/admin/</code>.</p> </div> </aside> <div class="space-y-8"> <div class="rounded-3xl border border-slate-800 bg-slate-900 p-8 shadow-xl shadow-slate-950/40"> <div class="mb-8"> <p class="text-sm uppercase tracking-[0.35em] text-sky-400">Admin Panel</p> <h1 class="mt-3 text-4xl font-bold text-white">Kelola Produk Souvenir</h1> <p class="mt-3 text-slate-400">Tambahkan, perbarui, atau hapus produk yang tampil di halaman Product.</p> </div> <div class="grid gap-8 xl:grid-cols-[1.3fr_0.7fr]"> <div id="product-form" class="rounded-3xl border border-slate-800 bg-slate-950 p-8"> <h2 class="text-2xl font-semibold text-white mb-6">Form Produk</h2> <form class="space-y-5"> <input type="hidden" id="product-id"> <label class="block text-sm font-medium text-slate-300">
Judul produk
<input id="title" type="text" class="mt-2 w-full rounded-3xl border border-slate-800 bg-slate-900 px-4 py-3 text-white shadow-sm focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20" required> </label> <label class="block text-sm font-medium text-slate-300">
Deskripsi singkat
<textarea id="description" rows="4" class="mt-2 w-full rounded-3xl border border-slate-800 bg-slate-900 px-4 py-3 text-white shadow-sm focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20" required></textarea> </label> <div class="grid grid-cols-1 gap-4 sm:grid-cols-2"> <label class="block text-sm font-medium text-slate-300">
Harga
<input id="price" type="text" class="mt-2 w-full rounded-3xl border border-slate-800 bg-slate-900 px-4 py-3 text-white shadow-sm focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20" required> </label> <label class="block text-sm font-medium text-slate-300">
Teks tombol
<input id="buttonText" type="text" class="mt-2 w-full rounded-3xl border border-slate-800 bg-slate-900 px-4 py-3 text-white shadow-sm focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20" required> </label> </div> <div class="grid grid-cols-1 gap-4 sm:grid-cols-2"> <label class="block text-sm font-medium text-slate-300">
Badge (opsional)
<input id="badge" type="text" class="mt-2 w-full rounded-3xl border border-slate-800 bg-slate-900 px-4 py-3 text-white shadow-sm focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20"> </label> <label class="block text-sm font-medium text-slate-300">
Gambar Utama (unggah dari desktop)
<div id="image-dropzone" class="mt-3 rounded-2xl border-2 border-dashed border-slate-700 p-6 text-center cursor-pointer"> <input id="imageFile" type="file" accept="image/*" class="hidden"> <div id="dropzone-content"> <div class="text-sm text-slate-400">Klik atau seret gambar ke sini</div> <div class="mt-3 text-xs text-slate-500">JPG, PNG, WebP (Max 5MB)</div> </div> </div> <input id="image" type="text" readonly class="mt-3 w-full rounded-3xl border border-slate-800 bg-slate-900 px-4 py-3 text-slate-400 shadow-sm" placeholder="Hasil unggahan akan muncul di sini setelah upload"> <div class="mt-3"> <img id="image-preview" src="" alt="Preview" class="hidden w-full max-w-lg max-h-96 rounded-2xl border border-slate-800 object-contain"> </div> </label> </div> <label class="block text-sm font-medium text-slate-300">
Fitur (pisahkan koma)
<input id="features" type="text" class="mt-2 w-full rounded-3xl border border-slate-800 bg-slate-900 px-4 py-3 text-white shadow-sm focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20" placeholder="Notebook custom, Tumbler branded"> </label> <div class="flex flex-col gap-3 sm:flex-row sm:items-center"> <button type="submit" class="inline-flex w-full items-center justify-center rounded-3xl bg-sky-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-sky-400 sm:w-auto">Simpan Produk</button> <button type="button" id="reset-button" class="inline-flex w-full items-center justify-center rounded-3xl border border-slate-700 bg-slate-900 px-6 py-3 text-sm font-semibold text-slate-200 transition hover:border-slate-600 hover:bg-slate-800 sm:w-auto">Bersihkan Form</button> </div> <p id="form-message" class="text-sm text-slate-400"></p> </form> </div> <div id="product-list" class="rounded-3xl border border-slate-800 bg-slate-950 p-8"> <h2 class="text-2xl font-semibold text-white mb-6">Daftar Produk</h2> <div class="overflow-x-auto rounded-3xl border border-slate-800 bg-slate-900 p-4"> <table class="min-w-full text-left text-sm text-slate-300"> <thead class="border-b border-slate-800 text-slate-400"> <tr> <th class="px-4 py-3">Judul</th> <th class="px-4 py-3">Harga</th> <th class="px-4 py-3">Aksi</th> </tr> </thead> <tbody id="product-table-body" class="divide-y divide-slate-800"></tbody> </table> </div> </div> </div> </div> </div> </div> </div> </section> <script type="module">
    const apiBase = '/api/products/';
    const productForm = document.getElementById('product-form');
    const formMessage = document.getElementById('form-message');
    const tableBody = document.getElementById('product-table-body');
    const resetButton = document.getElementById('reset-button');

    const fields = {
      id: document.getElementById('product-id'),
      title: document.getElementById('title'),
      description: document.getElementById('description'),
      price: document.getElementById('price'),
      buttonText: document.getElementById('buttonText'),
      badge: document.getElementById('badge'),
      image: document.getElementById('image'),
      imageFile: document.getElementById('imageFile'),
      features: document.getElementById('features'),
    };

    const previewImg = document.getElementById('image-preview');

    function resetForm() {
      fields.id.value = '';
      fields.title.value = '';
      fields.description.value = '';
      fields.price.value = '';
      fields.buttonText.value = '';
      fields.badge.value = '';
      fields.image.value = '';
      fields.features.value = '';
      if (fields.imageFile) {
        fields.imageFile.value = '';
      }
      if (previewImg) {
        previewImg.src = '';
        previewImg.classList.add('hidden');
      }
      formMessage.textContent = 'Form siap untuk menambah produk baru.';
    }

    function showMessage(message, isError = false) {
      formMessage.textContent = message;
      formMessage.className = isError ? 'text-sm text-red-500' : 'text-sm text-emerald-400';
    }

    async function fetchProducts() {
      try {
        const response = await fetch(apiBase);
        if (!response.ok) {
          const errorBody = await response.text();
          console.error('[admin] Failed to fetch products', response.status, errorBody);
          showMessage('Gagal memuat daftar produk dari server.', true);
          renderProducts([]);
          return;
        }

        const products = await response.json();
        renderProducts(products);
      } catch (err) {
        console.error('[admin] Fetch error products', err);
        showMessage('Gagal memuat daftar produk. Periksa koneksi atau server.', true);
        renderProducts([]);
      }
    }

    function renderProducts(products) {
      tableBody.innerHTML = products.length
        ? products.map(product => \`
            <tr>
              <td class="px-4 py-3 text-slate-100">\${product.title}</td>
              <td class="px-4 py-3 text-slate-100">\${product.price}</td>
              <td class="px-4 py-3">
                <button data-action="edit" data-id="\${product.id}" class="mr-2 rounded-full bg-sky-500 px-3 py-1 text-sm font-semibold text-white hover:bg-sky-400">Edit</button>
                <button data-action="delete" data-id="\${product.id}" class="rounded-full border border-red-500 px-3 py-1 text-sm font-semibold text-red-400 hover:bg-red-500/10">Hapus</button>
              </td>
            </tr>
          \`).join('')
        : '<tr><td class="px-4 py-6 text-slate-500" colspan="3">Belum ada produk.</td></tr>';
    }

    async function loadProduct(id) {
      const response = await fetch(\`\${apiBase}\${id}/\`);
      if (!response.ok) {
        showMessage('Gagal memuat produk untuk diedit.', true);
        return;
      }
      const product = await response.json();
      fields.id.value = product.id;
      fields.title.value = product.title;
      fields.description.value = product.description;
      fields.price.value = product.price;
      fields.buttonText.value = product.buttonText;
      fields.badge.value = product.badge || '';
      fields.image.value = product.image;
      fields.features.value = product.features.join(', ');
      showMessage('Mode edit: pastikan tekan Simpan Produk setelah selesai.');
    }

    async function deleteProduct(id) {
      if (!confirm('Hapus produk ini?')) return;
      const response = await fetch(\`\${apiBase}\${id}/\`, { method: 'DELETE' });
      if (!response.ok) {
        showMessage('Gagal menghapus produk.', true);
        return;
      }
      await fetchProducts();
      resetForm();
      showMessage('Produk berhasil dihapus.');
    }

    document.querySelector('form')?.addEventListener('submit', async (event) => {
      event.preventDefault();
      const imagePath = fields.image.value.trim() || '';

      const payload = {
        title: fields.title.value.trim(),
        description: fields.description.value.trim(),
        price: fields.price.value.trim(),
        buttonText: fields.buttonText.value.trim() || 'Pesan Sekarang',
        badge: fields.badge.value.trim(),
        image: imagePath || fields.image.value.trim() || '/images/paket-welcome2.webp',
        features: fields.features.value.split(',').map((item) => item.trim()).filter(Boolean),
      };

      const method = fields.id.value ? 'PUT' : 'POST';
      const url = fields.id.value ? \`\${apiBase}\${fields.id.value}/\` : apiBase;
      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errorBody = await response.json();
        showMessage(errorBody.error || 'Terjadi kesalahan saat menyimpan produk.', true);
        return;
      }

      await fetchProducts();
      if (method === 'POST') {
        resetForm();
        showMessage('Produk baru berhasil ditambahkan.');
      } else {
        showMessage('Perubahan produk berhasil disimpan.');
      }
    });

    resetButton.addEventListener('click', resetForm);

    tableBody.addEventListener('click', (event) => {
      const button = event.target.closest('button');
      if (!button) return;
      const id = button.dataset.id;
      if (!id) return;
      if (button.dataset.action === 'edit') {
        loadProduct(id);
      }
      if (button.dataset.action === 'delete') {
        deleteProduct(id);
      }
    });

    resetForm();
    fetchProducts();

    const dropzone = document.getElementById('image-dropzone');
    async function handleFile(file) {
      if (!file) return;
      const allowed = ['image/jpeg', 'image/png', 'image/webp'];
      const maxSize = 5 * 1024 * 1024; // 5MB
      if (!allowed.includes(file.type)) {
        showMessage('Tipe file tidak didukung. Gunakan JPG, PNG, atau WebP.', true);
        return;
      }
      if (file.size > maxSize) {
        showMessage('Ukuran file terlalu besar. Maks 5MB.', true);
        return;
      }

      const tmpUrl = URL.createObjectURL(file);
      if (previewImg) {
        previewImg.src = tmpUrl;
        previewImg.classList.remove('hidden');
      }

      const fd = new FormData();
      fd.append('file', file, file.name);
      showMessage('Mengunggah gambar...');
      let up;
      const uploadUrl = (typeof window !== 'undefined' && window.location && window.location.origin)
        ? \`\${window.location.origin}/api/upload/\`
        : '/api/upload/';
      try {
        up = await fetch(uploadUrl, { method: 'POST', body: fd });
      } catch (err) {
        console.error('[upload] Network error', err);
        showMessage('Gagal mengunggah gambar: jaringan gagal.', true);
        URL.revokeObjectURL(tmpUrl);
        return;
      }
      if (!up.ok) {
        let errText = \`Gagal mengunggah gambar. (status \${up.status})\`;
        try {
          const text = await up.text();
          try {
            const errBody = JSON.parse(text);
            if (errBody?.error) errText = \`Gagal: \${errBody.error}\`;
          } catch (e) {
            if (text) errText = \`Gagal: \${text}\`;
          }
        } catch (e) {}
        showMessage(errText, true);
        URL.revokeObjectURL(tmpUrl);
        return;
      }
      const upBody = await up.json();
      const publicPath = upBody.path;
      fields.image.value = publicPath || '';
      if (previewImg && publicPath) {
        previewImg.src = publicPath;
        previewImg.classList.remove('hidden');
      }
      showMessage('Gambar berhasil diunggah.');
      URL.revokeObjectURL(tmpUrl);
    }

    if (fields.imageFile) {
      fields.imageFile.addEventListener('change', (ev) => {
        const f = fields.imageFile.files && fields.imageFile.files[0];
        if (!f) return;
        handleFile(f);
      });
    }

    if (dropzone) {
      dropzone.addEventListener('click', () => fields.imageFile?.click());
      dropzone.addEventListener('dragover', (e) => { e.preventDefault(); dropzone.classList.add('ring-2','ring-sky-500'); });
      dropzone.addEventListener('dragleave', () => { dropzone.classList.remove('ring-2','ring-sky-500'); });
      dropzone.addEventListener('drop', (e) => {
        e.preventDefault();
        dropzone.classList.remove('ring-2','ring-sky-500');
        const files = e.dataTransfer?.files;
        if (!files || files.length === 0) return;
        handleFile(files[0]);
      });
    }
  <\/script> `], [" ", `<section class="min-h-screen bg-slate-950 py-10"> <div class="container mx-auto px-4 sm:px-6 lg:px-8"> <div class="grid gap-8 xl:grid-cols-[280px_1fr]"> <aside class="rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-xl shadow-slate-950/40"> <div class="mb-8"> <p class="text-xs uppercase tracking-[0.35em] text-sky-400">Admin</p> <h2 class="mt-3 text-3xl font-bold text-white">Panel Kontrol</h2> <p class="mt-3 text-sm text-slate-400">Navigasi cepat untuk mengelola produk katalog dan pengaturan.</p> </div> <nav class="space-y-2"> <a href="#product-form" class="block rounded-2xl px-4 py-3 text-sm font-medium text-slate-200 transition hover:bg-slate-800">Form Produk</a> <a href="#product-list" class="block rounded-2xl px-4 py-3 text-sm font-medium text-slate-200 transition hover:bg-slate-800">Daftar Produk</a> </nav> <div class="mt-10 rounded-3xl border border-slate-800 bg-slate-950 p-5"> <h3 class="text-sm font-semibold uppercase tracking-[0.3em] text-slate-400">Status Server</h3> <p class="mt-3 text-sm text-slate-300">API produk menggunakan MySQL dengan database \\\`souvenir_db\\\`.</p> <p class="mt-3 text-sm text-slate-300">Akses admin langsung melalui <code class="rounded bg-slate-800 px-2 py-1 text-slate-200">/admin/</code>.</p> </div> </aside> <div class="space-y-8"> <div class="rounded-3xl border border-slate-800 bg-slate-900 p-8 shadow-xl shadow-slate-950/40"> <div class="mb-8"> <p class="text-sm uppercase tracking-[0.35em] text-sky-400">Admin Panel</p> <h1 class="mt-3 text-4xl font-bold text-white">Kelola Produk Souvenir</h1> <p class="mt-3 text-slate-400">Tambahkan, perbarui, atau hapus produk yang tampil di halaman Product.</p> </div> <div class="grid gap-8 xl:grid-cols-[1.3fr_0.7fr]"> <div id="product-form" class="rounded-3xl border border-slate-800 bg-slate-950 p-8"> <h2 class="text-2xl font-semibold text-white mb-6">Form Produk</h2> <form class="space-y-5"> <input type="hidden" id="product-id"> <label class="block text-sm font-medium text-slate-300">
Judul produk
<input id="title" type="text" class="mt-2 w-full rounded-3xl border border-slate-800 bg-slate-900 px-4 py-3 text-white shadow-sm focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20" required> </label> <label class="block text-sm font-medium text-slate-300">
Deskripsi singkat
<textarea id="description" rows="4" class="mt-2 w-full rounded-3xl border border-slate-800 bg-slate-900 px-4 py-3 text-white shadow-sm focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20" required></textarea> </label> <div class="grid grid-cols-1 gap-4 sm:grid-cols-2"> <label class="block text-sm font-medium text-slate-300">
Harga
<input id="price" type="text" class="mt-2 w-full rounded-3xl border border-slate-800 bg-slate-900 px-4 py-3 text-white shadow-sm focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20" required> </label> <label class="block text-sm font-medium text-slate-300">
Teks tombol
<input id="buttonText" type="text" class="mt-2 w-full rounded-3xl border border-slate-800 bg-slate-900 px-4 py-3 text-white shadow-sm focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20" required> </label> </div> <div class="grid grid-cols-1 gap-4 sm:grid-cols-2"> <label class="block text-sm font-medium text-slate-300">
Badge (opsional)
<input id="badge" type="text" class="mt-2 w-full rounded-3xl border border-slate-800 bg-slate-900 px-4 py-3 text-white shadow-sm focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20"> </label> <label class="block text-sm font-medium text-slate-300">
Gambar Utama (unggah dari desktop)
<div id="image-dropzone" class="mt-3 rounded-2xl border-2 border-dashed border-slate-700 p-6 text-center cursor-pointer"> <input id="imageFile" type="file" accept="image/*" class="hidden"> <div id="dropzone-content"> <div class="text-sm text-slate-400">Klik atau seret gambar ke sini</div> <div class="mt-3 text-xs text-slate-500">JPG, PNG, WebP (Max 5MB)</div> </div> </div> <input id="image" type="text" readonly class="mt-3 w-full rounded-3xl border border-slate-800 bg-slate-900 px-4 py-3 text-slate-400 shadow-sm" placeholder="Hasil unggahan akan muncul di sini setelah upload"> <div class="mt-3"> <img id="image-preview" src="" alt="Preview" class="hidden w-full max-w-lg max-h-96 rounded-2xl border border-slate-800 object-contain"> </div> </label> </div> <label class="block text-sm font-medium text-slate-300">
Fitur (pisahkan koma)
<input id="features" type="text" class="mt-2 w-full rounded-3xl border border-slate-800 bg-slate-900 px-4 py-3 text-white shadow-sm focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20" placeholder="Notebook custom, Tumbler branded"> </label> <div class="flex flex-col gap-3 sm:flex-row sm:items-center"> <button type="submit" class="inline-flex w-full items-center justify-center rounded-3xl bg-sky-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-sky-400 sm:w-auto">Simpan Produk</button> <button type="button" id="reset-button" class="inline-flex w-full items-center justify-center rounded-3xl border border-slate-700 bg-slate-900 px-6 py-3 text-sm font-semibold text-slate-200 transition hover:border-slate-600 hover:bg-slate-800 sm:w-auto">Bersihkan Form</button> </div> <p id="form-message" class="text-sm text-slate-400"></p> </form> </div> <div id="product-list" class="rounded-3xl border border-slate-800 bg-slate-950 p-8"> <h2 class="text-2xl font-semibold text-white mb-6">Daftar Produk</h2> <div class="overflow-x-auto rounded-3xl border border-slate-800 bg-slate-900 p-4"> <table class="min-w-full text-left text-sm text-slate-300"> <thead class="border-b border-slate-800 text-slate-400"> <tr> <th class="px-4 py-3">Judul</th> <th class="px-4 py-3">Harga</th> <th class="px-4 py-3">Aksi</th> </tr> </thead> <tbody id="product-table-body" class="divide-y divide-slate-800"></tbody> </table> </div> </div> </div> </div> </div> </div> </div> </section> <script type="module">
    const apiBase = '/api/products/';
    const productForm = document.getElementById('product-form');
    const formMessage = document.getElementById('form-message');
    const tableBody = document.getElementById('product-table-body');
    const resetButton = document.getElementById('reset-button');

    const fields = {
      id: document.getElementById('product-id'),
      title: document.getElementById('title'),
      description: document.getElementById('description'),
      price: document.getElementById('price'),
      buttonText: document.getElementById('buttonText'),
      badge: document.getElementById('badge'),
      image: document.getElementById('image'),
      imageFile: document.getElementById('imageFile'),
      features: document.getElementById('features'),
    };

    const previewImg = document.getElementById('image-preview');

    function resetForm() {
      fields.id.value = '';
      fields.title.value = '';
      fields.description.value = '';
      fields.price.value = '';
      fields.buttonText.value = '';
      fields.badge.value = '';
      fields.image.value = '';
      fields.features.value = '';
      if (fields.imageFile) {
        fields.imageFile.value = '';
      }
      if (previewImg) {
        previewImg.src = '';
        previewImg.classList.add('hidden');
      }
      formMessage.textContent = 'Form siap untuk menambah produk baru.';
    }

    function showMessage(message, isError = false) {
      formMessage.textContent = message;
      formMessage.className = isError ? 'text-sm text-red-500' : 'text-sm text-emerald-400';
    }

    async function fetchProducts() {
      try {
        const response = await fetch(apiBase);
        if (!response.ok) {
          const errorBody = await response.text();
          console.error('[admin] Failed to fetch products', response.status, errorBody);
          showMessage('Gagal memuat daftar produk dari server.', true);
          renderProducts([]);
          return;
        }

        const products = await response.json();
        renderProducts(products);
      } catch (err) {
        console.error('[admin] Fetch error products', err);
        showMessage('Gagal memuat daftar produk. Periksa koneksi atau server.', true);
        renderProducts([]);
      }
    }

    function renderProducts(products) {
      tableBody.innerHTML = products.length
        ? products.map(product => \\\`
            <tr>
              <td class="px-4 py-3 text-slate-100">\\\${product.title}</td>
              <td class="px-4 py-3 text-slate-100">\\\${product.price}</td>
              <td class="px-4 py-3">
                <button data-action="edit" data-id="\\\${product.id}" class="mr-2 rounded-full bg-sky-500 px-3 py-1 text-sm font-semibold text-white hover:bg-sky-400">Edit</button>
                <button data-action="delete" data-id="\\\${product.id}" class="rounded-full border border-red-500 px-3 py-1 text-sm font-semibold text-red-400 hover:bg-red-500/10">Hapus</button>
              </td>
            </tr>
          \\\`).join('')
        : '<tr><td class="px-4 py-6 text-slate-500" colspan="3">Belum ada produk.</td></tr>';
    }

    async function loadProduct(id) {
      const response = await fetch(\\\`\\\${apiBase}\\\${id}/\\\`);
      if (!response.ok) {
        showMessage('Gagal memuat produk untuk diedit.', true);
        return;
      }
      const product = await response.json();
      fields.id.value = product.id;
      fields.title.value = product.title;
      fields.description.value = product.description;
      fields.price.value = product.price;
      fields.buttonText.value = product.buttonText;
      fields.badge.value = product.badge || '';
      fields.image.value = product.image;
      fields.features.value = product.features.join(', ');
      showMessage('Mode edit: pastikan tekan Simpan Produk setelah selesai.');
    }

    async function deleteProduct(id) {
      if (!confirm('Hapus produk ini?')) return;
      const response = await fetch(\\\`\\\${apiBase}\\\${id}/\\\`, { method: 'DELETE' });
      if (!response.ok) {
        showMessage('Gagal menghapus produk.', true);
        return;
      }
      await fetchProducts();
      resetForm();
      showMessage('Produk berhasil dihapus.');
    }

    document.querySelector('form')?.addEventListener('submit', async (event) => {
      event.preventDefault();
      const imagePath = fields.image.value.trim() || '';

      const payload = {
        title: fields.title.value.trim(),
        description: fields.description.value.trim(),
        price: fields.price.value.trim(),
        buttonText: fields.buttonText.value.trim() || 'Pesan Sekarang',
        badge: fields.badge.value.trim(),
        image: imagePath || fields.image.value.trim() || '/images/paket-welcome2.webp',
        features: fields.features.value.split(',').map((item) => item.trim()).filter(Boolean),
      };

      const method = fields.id.value ? 'PUT' : 'POST';
      const url = fields.id.value ? \\\`\\\${apiBase}\\\${fields.id.value}/\\\` : apiBase;
      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errorBody = await response.json();
        showMessage(errorBody.error || 'Terjadi kesalahan saat menyimpan produk.', true);
        return;
      }

      await fetchProducts();
      if (method === 'POST') {
        resetForm();
        showMessage('Produk baru berhasil ditambahkan.');
      } else {
        showMessage('Perubahan produk berhasil disimpan.');
      }
    });

    resetButton.addEventListener('click', resetForm);

    tableBody.addEventListener('click', (event) => {
      const button = event.target.closest('button');
      if (!button) return;
      const id = button.dataset.id;
      if (!id) return;
      if (button.dataset.action === 'edit') {
        loadProduct(id);
      }
      if (button.dataset.action === 'delete') {
        deleteProduct(id);
      }
    });

    resetForm();
    fetchProducts();

    const dropzone = document.getElementById('image-dropzone');
    async function handleFile(file) {
      if (!file) return;
      const allowed = ['image/jpeg', 'image/png', 'image/webp'];
      const maxSize = 5 * 1024 * 1024; // 5MB
      if (!allowed.includes(file.type)) {
        showMessage('Tipe file tidak didukung. Gunakan JPG, PNG, atau WebP.', true);
        return;
      }
      if (file.size > maxSize) {
        showMessage('Ukuran file terlalu besar. Maks 5MB.', true);
        return;
      }

      const tmpUrl = URL.createObjectURL(file);
      if (previewImg) {
        previewImg.src = tmpUrl;
        previewImg.classList.remove('hidden');
      }

      const fd = new FormData();
      fd.append('file', file, file.name);
      showMessage('Mengunggah gambar...');
      let up;
      const uploadUrl = (typeof window !== 'undefined' && window.location && window.location.origin)
        ? \\\`\\\${window.location.origin}/api/upload/\\\`
        : '/api/upload/';
      try {
        up = await fetch(uploadUrl, { method: 'POST', body: fd });
      } catch (err) {
        console.error('[upload] Network error', err);
        showMessage('Gagal mengunggah gambar: jaringan gagal.', true);
        URL.revokeObjectURL(tmpUrl);
        return;
      }
      if (!up.ok) {
        let errText = \\\`Gagal mengunggah gambar. (status \\\${up.status})\\\`;
        try {
          const text = await up.text();
          try {
            const errBody = JSON.parse(text);
            if (errBody?.error) errText = \\\`Gagal: \\\${errBody.error}\\\`;
          } catch (e) {
            if (text) errText = \\\`Gagal: \\\${text}\\\`;
          }
        } catch (e) {}
        showMessage(errText, true);
        URL.revokeObjectURL(tmpUrl);
        return;
      }
      const upBody = await up.json();
      const publicPath = upBody.path;
      fields.image.value = publicPath || '';
      if (previewImg && publicPath) {
        previewImg.src = publicPath;
        previewImg.classList.remove('hidden');
      }
      showMessage('Gambar berhasil diunggah.');
      URL.revokeObjectURL(tmpUrl);
    }

    if (fields.imageFile) {
      fields.imageFile.addEventListener('change', (ev) => {
        const f = fields.imageFile.files && fields.imageFile.files[0];
        if (!f) return;
        handleFile(f);
      });
    }

    if (dropzone) {
      dropzone.addEventListener('click', () => fields.imageFile?.click());
      dropzone.addEventListener('dragover', (e) => { e.preventDefault(); dropzone.classList.add('ring-2','ring-sky-500'); });
      dropzone.addEventListener('dragleave', () => { dropzone.classList.remove('ring-2','ring-sky-500'); });
      dropzone.addEventListener('drop', (e) => {
        e.preventDefault();
        dropzone.classList.remove('ring-2','ring-sky-500');
        const files = e.dataTransfer?.files;
        if (!files || files.length === 0) return;
        handleFile(files[0]);
      });
    }
  <\/script> `])), maybeRenderHead()) })}`;
}, "D:/zenix-master/src/pages/admin.astro", void 0);

const $$file = "D:/zenix-master/src/pages/admin.astro";
const $$url = "/admin/";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Admin,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
