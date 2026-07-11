import { c as createComponent } from './astro-component_h71figBF.mjs';
import 'piccolore';
import { y as renderComponent, D as renderTemplate, v as maybeRenderHead } from './entrypoint_oOETPqO6.mjs';
import { $ as $$BaseLayout } from './BaseLayout_Ds0RAdCB.mjs';

const $$Privacy = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, { "title": "Kebijakan Privasi", "description": "Kebijakan privasi untuk layanan souvenir kantor kami." }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<div class="py-16 md:py-24"> <div class="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl"> <h1 class="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-8">Kebijakan Privasi</h1> <div class="prose prose-slate dark:prose-invert max-w-none"> <p class="text-sm text-slate-500 dark:text-slate-400 mb-8">Terakhir diperbarui: 9 Juli 2026</p> <h2>1. Informasi yang Kami Kumpulkan</h2> <p>Kami mengumpulkan informasi yang diperlukan untuk membantu Anda memesan souvenir kantor, menghubungi tim kami, dan memastikan pesanan berjalan dengan baik.</p> <h2>2. Cara Kami Menggunakan Informasi</h2> <p>Informasi yang kami terima digunakan untuk mengelola pesanan, memberikan rekomendasi produk, serta meningkatkan pelayanan kami.</p> <h2>3. Berbagi Informasi</h2> <p>Kami tidak membagikan data pribadi Anda kepada pihak lain tanpa izin, kecuali untuk kebutuhan layanan pengiriman, pembayaran, atau sesuai aturan yang berlaku.</p> <h2>4. Keamanan Data</h2> <p>Kami berupaya menjaga keamanan data pelanggan dan melindungi informasi yang kami simpan dari akses yang tidak sah.</p> <h2>5. Hak Anda</h2> <p>Anda dapat meminta akses, koreksi, atau penghapusan data pribadi Anda sesuai kebutuhan dan ketentuan yang berlaku.</p> </div> </div> </div> ` })}`;
}, "D:/zenix-master/src/pages/privacy.astro", void 0);

const $$file = "D:/zenix-master/src/pages/privacy.astro";
const $$url = "/privacy/";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Privacy,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
