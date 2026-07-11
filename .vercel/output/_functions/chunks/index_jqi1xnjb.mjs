import { c as createComponent } from './astro-component_BUtl5qcv.mjs';
import 'piccolore';
import { y as renderComponent, D as renderTemplate, v as maybeRenderHead } from './entrypoint_BltK55eS.mjs';
import { $ as $$BaseLayout } from './BaseLayout_EOcBk0V0.mjs';

var __freeze = Object.freeze;
var __defProp = Object.defineProperty;
var __template = (cooked, raw) => __freeze(__defProp(cooked, "raw", { value: __freeze(raw || cooked.slice()) }));
var _a;
const $$Index = createComponent(async ($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, { "title": "Admin Blog", "description": "Panel admin untuk mengelola artikel blog.", "hideNavbar": true }, { "default": async ($$result2) => renderTemplate(_a || (_a = __template([" ", `<section class="min-h-screen bg-slate-950 py-10"> <div class="container mx-auto px-4 sm:px-6 lg:px-8"> <div class="grid gap-8 xl:grid-cols-[280px_1fr]"> <aside class="rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-xl shadow-slate-950/40"> <div class="mb-8"> <p class="text-xs uppercase tracking-[0.35em] text-sky-400">Admin Blog</p> <h2 class="mt-3 text-3xl font-bold text-white">Kelola Artikel</h2> <p class="mt-3 text-sm text-slate-400">Buat, perbarui, atau hapus artikel blog langsung dari panel ini.</p> </div> <nav class="space-y-2"> <a href="#blog-form" class="block rounded-2xl px-4 py-3 text-sm font-medium text-slate-200 transition hover:bg-slate-800">Form Artikel</a> <a href="#blog-list" class="block rounded-2xl px-4 py-3 text-sm font-medium text-slate-200 transition hover:bg-slate-800">Daftar Artikel</a> </nav> <div class="mt-10 rounded-3xl border border-slate-800 bg-slate-950 p-5"> <h3 class="text-sm font-semibold uppercase tracking-[0.3em] text-slate-400">Petunjuk</h3> <p class="mt-3 text-sm text-slate-300">Gunakan form untuk membuat artikel baru atau edit artikel yang ada dari daftar.</p> <p class="mt-2 text-sm text-slate-300">Semua perubahan disimpan ke penyimpanan JSON lokal yang kompatibel dengan Vercel.</p> </div> </aside> <div class="space-y-8"> <div class="rounded-3xl border border-slate-800 bg-slate-900 p-8 shadow-xl shadow-slate-950/40"> <div class="mb-8"> <p class="text-sm uppercase tracking-[0.35em] text-sky-400">Admin Blog</p> <h1 class="mt-3 text-4xl font-bold text-white">Kelola Artikel Blog</h1> <p class="mt-3 text-slate-400">Formulir ini terhubung ke API blog yang telah dimigrasikan ke JSON lokal.</p> </div> <div class="grid gap-8 xl:grid-cols-[1.35fr_0.65fr]"> <div id="blog-form" class="rounded-3xl border border-slate-800 bg-slate-950 p-8"> <h2 class="text-2xl font-semibold text-white mb-6">Artikel Baru / Edit</h2> <form class="space-y-5"> <input type="hidden" id="post-id"> <label class="block text-sm font-medium text-slate-300">
Slug Artikel (opsional)
<input id="id" type="text" class="mt-2 w-full rounded-3xl border border-slate-800 bg-slate-900 px-4 py-3 text-white shadow-sm focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20" placeholder="auto-generated dari judul jika kosong"> </label> <label class="block text-sm font-medium text-slate-300">
Judul
<input id="title" type="text" required class="mt-2 w-full rounded-3xl border border-slate-800 bg-slate-900 px-4 py-3 text-white shadow-sm focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20"> </label> <label class="block text-sm font-medium text-slate-300">
Deskripsi singkat
<textarea id="description" rows="3" required class="mt-2 w-full rounded-3xl border border-slate-800 bg-slate-900 px-4 py-3 text-white shadow-sm focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20"></textarea> </label> <label class="block text-sm font-medium text-slate-300">
Konten blog (Markdown)
<textarea id="content" rows="8" required class="mt-2 w-full rounded-3xl border border-slate-800 bg-slate-900 px-4 py-3 text-white shadow-sm focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20"></textarea> </label> <div class="grid grid-cols-1 gap-4 sm:grid-cols-2"> <label class="block text-sm font-medium text-slate-300">
Penulis
<input id="author" type="text" class="mt-2 w-full rounded-3xl border border-slate-800 bg-slate-900 px-4 py-3 text-white shadow-sm focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20" placeholder="Admin"> </label> <label class="block text-sm font-medium text-slate-300">
Tanggal publikasi
<input id="pubDate" type="date" class="mt-2 w-full rounded-3xl border border-slate-800 bg-slate-900 px-4 py-3 text-white shadow-sm focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20"> </label> </div> <label class="block text-sm font-medium text-slate-300">
Gambar Header
<input id="image" type="text" class="mt-2 w-full rounded-3xl border border-slate-800 bg-slate-900 px-4 py-3 text-white shadow-sm focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20" placeholder="/images/post-thumbnail.jpg"> </label> <label class="block text-sm font-medium text-slate-300">
Tags (pisahkan dengan koma)
<input id="tags" type="text" class="mt-2 w-full rounded-3xl border border-slate-800 bg-slate-900 px-4 py-3 text-white shadow-sm focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20" placeholder="release, astro, tips"> </label> <label class="inline-flex items-center gap-3 text-sm font-medium text-slate-300"> <input id="draft" type="checkbox" class="h-4 w-4 rounded border-slate-700 bg-slate-900 text-sky-500 focus:ring-sky-500">
Simpan sebagai draft
</label> <div class="flex flex-col gap-3 sm:flex-row sm:items-center"> <button type="submit" class="inline-flex w-full items-center justify-center rounded-3xl bg-sky-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-sky-400 sm:w-auto">Simpan Artikel</button> <button type="button" id="reset-button" class="inline-flex w-full items-center justify-center rounded-3xl border border-slate-700 bg-slate-900 px-6 py-3 text-sm font-semibold text-slate-200 transition hover:border-slate-600 hover:bg-slate-800 sm:w-auto">Reset Form</button> </div> <p id="form-message" class="text-sm text-slate-400">Form siap untuk menambah artikel baru.</p> </form> </div> <div id="blog-list" class="rounded-3xl border border-slate-800 bg-slate-950 p-8"> <h2 class="text-2xl font-semibold text-white mb-6">Daftar Artikel</h2> <div class="overflow-x-auto rounded-3xl border border-slate-800 bg-slate-900 p-4"> <table class="min-w-full text-left text-sm text-slate-300"> <thead class="border-b border-slate-800 text-slate-400"> <tr> <th class="px-4 py-3">Judul</th> <th class="px-4 py-3">Status</th> <th class="px-4 py-3">Aksi</th> </tr> </thead> <tbody id="post-table-body" class="divide-y divide-slate-800"></tbody> </table> </div> </div> </div> </div> </div> </div> </div> </section> <script type="module">
    const apiBase = '/api/blog/';
    const postTableBody = document.getElementById('post-table-body');
    const formMessage = document.getElementById('form-message');
    const resetButton = document.getElementById('reset-button');
    const form = document.querySelector('form');

    const fields = {
      postId: document.getElementById('post-id'),
      id: document.getElementById('id'),
      title: document.getElementById('title'),
      description: document.getElementById('description'),
      content: document.getElementById('content'),
      author: document.getElementById('author'),
      pubDate: document.getElementById('pubDate'),
      image: document.getElementById('image'),
      tags: document.getElementById('tags'),
      draft: document.getElementById('draft'),
    };

    function showMessage(message, isError = false) {
      formMessage.textContent = message;
      formMessage.className = isError ? 'text-sm text-red-500' : 'text-sm text-emerald-400';
    }

    function resetForm() {
      fields.postId.value = '';
      fields.id.value = '';
      fields.title.value = '';
      fields.description.value = '';
      fields.content.value = '';
      fields.author.value = '';
      fields.pubDate.value = '';
      fields.image.value = '';
      fields.tags.value = '';
      fields.draft.checked = false;
      showMessage('Form siap untuk menambah artikel baru.');
    }

    function renderPosts(posts) {
      postTableBody.innerHTML = posts.length
        ? posts
            .map((post) => \`
              <tr>
                <td class="px-4 py-3 text-slate-100">\${post.title}</td>
                <td class="px-4 py-3 text-slate-100">\${post.draft ? 'Draft' : 'Publikasi'}</td>
                <td class="px-4 py-3">
                  <button data-action="edit" data-id="\${post.id}" class="mr-2 rounded-full bg-sky-500 px-3 py-1 text-sm font-semibold text-white hover:bg-sky-400">Edit</button>
                  <button data-action="delete" data-id="\${post.id}" class="rounded-full border border-red-500 px-3 py-1 text-sm font-semibold text-red-400 hover:bg-red-500/10">Hapus</button>
                </td>
              </tr>
            \`)
            .join('')
        : '<tr><td class="px-4 py-6 text-slate-500" colspan="3">Belum ada artikel.</td></tr>';
    }

    async function fetchPosts() {
      try {
        const response = await fetch(apiBase);
        if (!response.ok) {
          showMessage('Gagal memuat daftar artikel.', true);
          renderPosts([]);
          return;
        }

        const posts = await response.json();
        renderPosts(posts);
      } catch (error) {
        console.error('[admin] Fetch posts error', error);
        showMessage('Gagal memuat daftar artikel. Periksa koneksi.', true);
        renderPosts([]);
      }
    }

    async function loadPost(id) {
      try {
        const response = await fetch(\`\${apiBase}\${id}/\`);
        if (!response.ok) {
          showMessage('Gagal memuat artikel untuk diedit.', true);
          return;
        }

        const post = await response.json();
        fields.postId.value = post.id;
        fields.id.value = post.id;
        fields.title.value = post.title;
        fields.description.value = post.description;
        fields.content.value = post.content;
        fields.author.value = post.author || '';
        fields.pubDate.value = post.pubDate ? new Date(post.pubDate).toISOString().slice(0, 10) : '';
        fields.image.value = post.image || '';
        fields.tags.value = Array.isArray(post.tags) ? post.tags.join(', ') : '';
        fields.draft.checked = Boolean(post.draft);
        showMessage('Mode edit aktif. Perbarui data dan klik Simpan Artikel.');
      } catch (error) {
        console.error('[admin] Load post error', error);
        showMessage('Gagal memuat artikel untuk diedit.', true);
      }
    }

    async function deletePost(id) {
      if (!confirm('Yakin ingin menghapus artikel ini?')) return;
      try {
        const response = await fetch(\`\${apiBase}\${id}/\`, { method: 'DELETE' });
        if (!response.ok) {
          const payload = await response.json();
          showMessage(payload.error || 'Gagal menghapus artikel.', true);
          return;
        }
        await fetchPosts();
        resetForm();
        showMessage('Artikel berhasil dihapus.');
      } catch (error) {
        console.error('[admin] Delete post error', error);
        showMessage('Gagal menghapus artikel. Periksa koneksi.', true);
      }
    }

    form?.addEventListener('submit', async (event) => {
      event.preventDefault();

      const payload = {
        id: fields.id.value.trim() || undefined,
        title: fields.title.value.trim(),
        description: fields.description.value.trim(),
        content: fields.content.value.trim(),
        author: fields.author.value.trim() || 'Admin',
        pubDate: fields.pubDate.value ? new Date(fields.pubDate.value).toISOString() : undefined,
        image: fields.image.value.trim() || '/images/blog-default.png',
        tags: fields.tags.value.split(',').map((value) => value.trim()).filter(Boolean),
        draft: fields.draft.checked,
      };

      if (!payload.title || !payload.description || !payload.content) {
        showMessage('Judul, deskripsi, dan konten wajib diisi.', true);
        return;
      }

      const method = fields.postId.value ? 'PUT' : 'POST';
      const url = fields.postId.value ? \`\${apiBase}\${fields.postId.value}/\` : apiBase;

      try {
        const response = await fetch(url, {
          method,
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });

        const result = await response.json();
        if (!response.ok) {
          showMessage(result.error || 'Terjadi kesalahan saat menyimpan artikel.', true);
          return;
        }

        await fetchPosts();
        resetForm();
        showMessage(method === 'POST' ? 'Artikel berhasil dibuat.' : 'Artikel berhasil diperbarui.');
      } catch (error) {
        console.error('[admin] Save post error', error);
        showMessage('Gagal menyimpan artikel. Periksa koneksi.', true);
      }
    });

    resetButton?.addEventListener('click', () => {
      resetForm();
    });

    postTableBody?.addEventListener('click', (event) => {
      const target = event.target;
      if (!(target instanceof HTMLElement)) return;

      const action = target.dataset.action;
      const id = target.dataset.id;
      if (!action || !id) return;

      if (action === 'edit') {
        loadPost(id);
      }
      if (action === 'delete') {
        deletePost(id);
      }
    });

    fetchPosts();
  <\/script> `], [" ", `<section class="min-h-screen bg-slate-950 py-10"> <div class="container mx-auto px-4 sm:px-6 lg:px-8"> <div class="grid gap-8 xl:grid-cols-[280px_1fr]"> <aside class="rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-xl shadow-slate-950/40"> <div class="mb-8"> <p class="text-xs uppercase tracking-[0.35em] text-sky-400">Admin Blog</p> <h2 class="mt-3 text-3xl font-bold text-white">Kelola Artikel</h2> <p class="mt-3 text-sm text-slate-400">Buat, perbarui, atau hapus artikel blog langsung dari panel ini.</p> </div> <nav class="space-y-2"> <a href="#blog-form" class="block rounded-2xl px-4 py-3 text-sm font-medium text-slate-200 transition hover:bg-slate-800">Form Artikel</a> <a href="#blog-list" class="block rounded-2xl px-4 py-3 text-sm font-medium text-slate-200 transition hover:bg-slate-800">Daftar Artikel</a> </nav> <div class="mt-10 rounded-3xl border border-slate-800 bg-slate-950 p-5"> <h3 class="text-sm font-semibold uppercase tracking-[0.3em] text-slate-400">Petunjuk</h3> <p class="mt-3 text-sm text-slate-300">Gunakan form untuk membuat artikel baru atau edit artikel yang ada dari daftar.</p> <p class="mt-2 text-sm text-slate-300">Semua perubahan disimpan ke penyimpanan JSON lokal yang kompatibel dengan Vercel.</p> </div> </aside> <div class="space-y-8"> <div class="rounded-3xl border border-slate-800 bg-slate-900 p-8 shadow-xl shadow-slate-950/40"> <div class="mb-8"> <p class="text-sm uppercase tracking-[0.35em] text-sky-400">Admin Blog</p> <h1 class="mt-3 text-4xl font-bold text-white">Kelola Artikel Blog</h1> <p class="mt-3 text-slate-400">Formulir ini terhubung ke API blog yang telah dimigrasikan ke JSON lokal.</p> </div> <div class="grid gap-8 xl:grid-cols-[1.35fr_0.65fr]"> <div id="blog-form" class="rounded-3xl border border-slate-800 bg-slate-950 p-8"> <h2 class="text-2xl font-semibold text-white mb-6">Artikel Baru / Edit</h2> <form class="space-y-5"> <input type="hidden" id="post-id"> <label class="block text-sm font-medium text-slate-300">
Slug Artikel (opsional)
<input id="id" type="text" class="mt-2 w-full rounded-3xl border border-slate-800 bg-slate-900 px-4 py-3 text-white shadow-sm focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20" placeholder="auto-generated dari judul jika kosong"> </label> <label class="block text-sm font-medium text-slate-300">
Judul
<input id="title" type="text" required class="mt-2 w-full rounded-3xl border border-slate-800 bg-slate-900 px-4 py-3 text-white shadow-sm focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20"> </label> <label class="block text-sm font-medium text-slate-300">
Deskripsi singkat
<textarea id="description" rows="3" required class="mt-2 w-full rounded-3xl border border-slate-800 bg-slate-900 px-4 py-3 text-white shadow-sm focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20"></textarea> </label> <label class="block text-sm font-medium text-slate-300">
Konten blog (Markdown)
<textarea id="content" rows="8" required class="mt-2 w-full rounded-3xl border border-slate-800 bg-slate-900 px-4 py-3 text-white shadow-sm focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20"></textarea> </label> <div class="grid grid-cols-1 gap-4 sm:grid-cols-2"> <label class="block text-sm font-medium text-slate-300">
Penulis
<input id="author" type="text" class="mt-2 w-full rounded-3xl border border-slate-800 bg-slate-900 px-4 py-3 text-white shadow-sm focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20" placeholder="Admin"> </label> <label class="block text-sm font-medium text-slate-300">
Tanggal publikasi
<input id="pubDate" type="date" class="mt-2 w-full rounded-3xl border border-slate-800 bg-slate-900 px-4 py-3 text-white shadow-sm focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20"> </label> </div> <label class="block text-sm font-medium text-slate-300">
Gambar Header
<input id="image" type="text" class="mt-2 w-full rounded-3xl border border-slate-800 bg-slate-900 px-4 py-3 text-white shadow-sm focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20" placeholder="/images/post-thumbnail.jpg"> </label> <label class="block text-sm font-medium text-slate-300">
Tags (pisahkan dengan koma)
<input id="tags" type="text" class="mt-2 w-full rounded-3xl border border-slate-800 bg-slate-900 px-4 py-3 text-white shadow-sm focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20" placeholder="release, astro, tips"> </label> <label class="inline-flex items-center gap-3 text-sm font-medium text-slate-300"> <input id="draft" type="checkbox" class="h-4 w-4 rounded border-slate-700 bg-slate-900 text-sky-500 focus:ring-sky-500">
Simpan sebagai draft
</label> <div class="flex flex-col gap-3 sm:flex-row sm:items-center"> <button type="submit" class="inline-flex w-full items-center justify-center rounded-3xl bg-sky-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-sky-400 sm:w-auto">Simpan Artikel</button> <button type="button" id="reset-button" class="inline-flex w-full items-center justify-center rounded-3xl border border-slate-700 bg-slate-900 px-6 py-3 text-sm font-semibold text-slate-200 transition hover:border-slate-600 hover:bg-slate-800 sm:w-auto">Reset Form</button> </div> <p id="form-message" class="text-sm text-slate-400">Form siap untuk menambah artikel baru.</p> </form> </div> <div id="blog-list" class="rounded-3xl border border-slate-800 bg-slate-950 p-8"> <h2 class="text-2xl font-semibold text-white mb-6">Daftar Artikel</h2> <div class="overflow-x-auto rounded-3xl border border-slate-800 bg-slate-900 p-4"> <table class="min-w-full text-left text-sm text-slate-300"> <thead class="border-b border-slate-800 text-slate-400"> <tr> <th class="px-4 py-3">Judul</th> <th class="px-4 py-3">Status</th> <th class="px-4 py-3">Aksi</th> </tr> </thead> <tbody id="post-table-body" class="divide-y divide-slate-800"></tbody> </table> </div> </div> </div> </div> </div> </div> </div> </section> <script type="module">
    const apiBase = '/api/blog/';
    const postTableBody = document.getElementById('post-table-body');
    const formMessage = document.getElementById('form-message');
    const resetButton = document.getElementById('reset-button');
    const form = document.querySelector('form');

    const fields = {
      postId: document.getElementById('post-id'),
      id: document.getElementById('id'),
      title: document.getElementById('title'),
      description: document.getElementById('description'),
      content: document.getElementById('content'),
      author: document.getElementById('author'),
      pubDate: document.getElementById('pubDate'),
      image: document.getElementById('image'),
      tags: document.getElementById('tags'),
      draft: document.getElementById('draft'),
    };

    function showMessage(message, isError = false) {
      formMessage.textContent = message;
      formMessage.className = isError ? 'text-sm text-red-500' : 'text-sm text-emerald-400';
    }

    function resetForm() {
      fields.postId.value = '';
      fields.id.value = '';
      fields.title.value = '';
      fields.description.value = '';
      fields.content.value = '';
      fields.author.value = '';
      fields.pubDate.value = '';
      fields.image.value = '';
      fields.tags.value = '';
      fields.draft.checked = false;
      showMessage('Form siap untuk menambah artikel baru.');
    }

    function renderPosts(posts) {
      postTableBody.innerHTML = posts.length
        ? posts
            .map((post) => \\\`
              <tr>
                <td class="px-4 py-3 text-slate-100">\\\${post.title}</td>
                <td class="px-4 py-3 text-slate-100">\\\${post.draft ? 'Draft' : 'Publikasi'}</td>
                <td class="px-4 py-3">
                  <button data-action="edit" data-id="\\\${post.id}" class="mr-2 rounded-full bg-sky-500 px-3 py-1 text-sm font-semibold text-white hover:bg-sky-400">Edit</button>
                  <button data-action="delete" data-id="\\\${post.id}" class="rounded-full border border-red-500 px-3 py-1 text-sm font-semibold text-red-400 hover:bg-red-500/10">Hapus</button>
                </td>
              </tr>
            \\\`)
            .join('')
        : '<tr><td class="px-4 py-6 text-slate-500" colspan="3">Belum ada artikel.</td></tr>';
    }

    async function fetchPosts() {
      try {
        const response = await fetch(apiBase);
        if (!response.ok) {
          showMessage('Gagal memuat daftar artikel.', true);
          renderPosts([]);
          return;
        }

        const posts = await response.json();
        renderPosts(posts);
      } catch (error) {
        console.error('[admin] Fetch posts error', error);
        showMessage('Gagal memuat daftar artikel. Periksa koneksi.', true);
        renderPosts([]);
      }
    }

    async function loadPost(id) {
      try {
        const response = await fetch(\\\`\\\${apiBase}\\\${id}/\\\`);
        if (!response.ok) {
          showMessage('Gagal memuat artikel untuk diedit.', true);
          return;
        }

        const post = await response.json();
        fields.postId.value = post.id;
        fields.id.value = post.id;
        fields.title.value = post.title;
        fields.description.value = post.description;
        fields.content.value = post.content;
        fields.author.value = post.author || '';
        fields.pubDate.value = post.pubDate ? new Date(post.pubDate).toISOString().slice(0, 10) : '';
        fields.image.value = post.image || '';
        fields.tags.value = Array.isArray(post.tags) ? post.tags.join(', ') : '';
        fields.draft.checked = Boolean(post.draft);
        showMessage('Mode edit aktif. Perbarui data dan klik Simpan Artikel.');
      } catch (error) {
        console.error('[admin] Load post error', error);
        showMessage('Gagal memuat artikel untuk diedit.', true);
      }
    }

    async function deletePost(id) {
      if (!confirm('Yakin ingin menghapus artikel ini?')) return;
      try {
        const response = await fetch(\\\`\\\${apiBase}\\\${id}/\\\`, { method: 'DELETE' });
        if (!response.ok) {
          const payload = await response.json();
          showMessage(payload.error || 'Gagal menghapus artikel.', true);
          return;
        }
        await fetchPosts();
        resetForm();
        showMessage('Artikel berhasil dihapus.');
      } catch (error) {
        console.error('[admin] Delete post error', error);
        showMessage('Gagal menghapus artikel. Periksa koneksi.', true);
      }
    }

    form?.addEventListener('submit', async (event) => {
      event.preventDefault();

      const payload = {
        id: fields.id.value.trim() || undefined,
        title: fields.title.value.trim(),
        description: fields.description.value.trim(),
        content: fields.content.value.trim(),
        author: fields.author.value.trim() || 'Admin',
        pubDate: fields.pubDate.value ? new Date(fields.pubDate.value).toISOString() : undefined,
        image: fields.image.value.trim() || '/images/blog-default.png',
        tags: fields.tags.value.split(',').map((value) => value.trim()).filter(Boolean),
        draft: fields.draft.checked,
      };

      if (!payload.title || !payload.description || !payload.content) {
        showMessage('Judul, deskripsi, dan konten wajib diisi.', true);
        return;
      }

      const method = fields.postId.value ? 'PUT' : 'POST';
      const url = fields.postId.value ? \\\`\\\${apiBase}\\\${fields.postId.value}/\\\` : apiBase;

      try {
        const response = await fetch(url, {
          method,
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });

        const result = await response.json();
        if (!response.ok) {
          showMessage(result.error || 'Terjadi kesalahan saat menyimpan artikel.', true);
          return;
        }

        await fetchPosts();
        resetForm();
        showMessage(method === 'POST' ? 'Artikel berhasil dibuat.' : 'Artikel berhasil diperbarui.');
      } catch (error) {
        console.error('[admin] Save post error', error);
        showMessage('Gagal menyimpan artikel. Periksa koneksi.', true);
      }
    });

    resetButton?.addEventListener('click', () => {
      resetForm();
    });

    postTableBody?.addEventListener('click', (event) => {
      const target = event.target;
      if (!(target instanceof HTMLElement)) return;

      const action = target.dataset.action;
      const id = target.dataset.id;
      if (!action || !id) return;

      if (action === 'edit') {
        loadPost(id);
      }
      if (action === 'delete') {
        deletePost(id);
      }
    });

    fetchPosts();
  <\/script> `])), maybeRenderHead()) })}`;
}, "D:/zenix-master/src/pages/admin/blog/index.astro", void 0);

const $$file = "D:/zenix-master/src/pages/admin/blog/index.astro";
const $$url = "/admin/blog/";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Index,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
