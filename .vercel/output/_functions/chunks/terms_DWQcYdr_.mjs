import { c as createComponent } from './astro-component_BUtl5qcv.mjs';
import 'piccolore';
import { y as renderComponent, D as renderTemplate, v as maybeRenderHead } from './entrypoint_BltK55eS.mjs';
import { $ as $$BaseLayout } from './BaseLayout_EOcBk0V0.mjs';

const $$Terms = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, { "title": "Syarat Layanan", "description": "Syarat layanan untuk pemesanan souvenir kantor kami." }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<div class="py-16 md:py-24"> <div class="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl"> <h1 class="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-8">Syarat Layanan</h1> <div class="prose prose-slate dark:prose-invert max-w-none"> <p class="text-sm text-slate-500 dark:text-slate-400 mb-8">Terakhir diperbarui: 9 Juli 2026</p> <h2>1. Persetujuan Terhadap Syarat</h2> <p>Dengan mengakses atau menggunakan layanan kami, Anda setuju untuk mematuhi syarat layanan ini. Jika Anda tidak setuju, mohon untuk tidak melanjutkan pemesanan.</p> <h2>2. Hak Kekayaan Intelektual</h2> <p>Desain, logo, dan hasil custom yang dibuat untuk kebutuhan souvenir kantor menjadi bagian dari layanan yang kami sediakan sesuai kesepakatan pemesanan.</p> <h2>3. Lisensi Penggunaan</h2> <p>Setiap produk yang kami kirim dapat digunakan sesuai kebutuhan perusahaan Anda, termasuk untuk acara, hadiah karyawan, dan kebutuhan branding.</p> <h2>4. Perubahan</h2> <p>Kami dapat memperbarui syarat layanan sewaktu-waktu untuk menyesuaikan dengan kebijakan operasional dan kualitas layanan.</p> <h2>5. Hubungi Kami</h2> <p>Jika Anda memiliki pertanyaan terkait layanan atau pemesanan, silakan hubungi tim kami.</p> </div> </div> </div> ` })}`;
}, "D:/zenix-master/src/pages/terms.astro", void 0);

const $$file = "D:/zenix-master/src/pages/terms.astro";
const $$url = "/terms/";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Terms,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
