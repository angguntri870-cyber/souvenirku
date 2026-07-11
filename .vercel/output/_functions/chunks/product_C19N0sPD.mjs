import { c as createComponent } from './astro-component_BUtl5qcv.mjs';
import 'piccolore';
import { y as renderComponent, D as renderTemplate, v as maybeRenderHead } from './entrypoint_BltK55eS.mjs';
import { $ as $$BaseLayout } from './BaseLayout_EOcBk0V0.mjs';
import { $ as $$Pricing } from './Pricing_CQv-1eP7.mjs';
import { $ as $$FAQ } from './FAQ_nnveEbhx.mjs';
import { g as getAllProducts } from './product-db-supabase_BmF4gFHK.mjs';

const $$Product = createComponent(async ($$result, $$props, $$slots) => {
  const products = await getAllProducts();
  return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, { "title": "Product", "description": "Produk souvenir kantor premium untuk kebutuhan perusahaan." }, { "default": async ($$result2) => renderTemplate` ${maybeRenderHead()}<section class="bg-slate-50 dark:bg-[#0c0c0f] border-b border-slate-200 dark:border-slate-800 py-20 md:py-28"> <div class="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl text-center"> <p class="text-sm font-semibold uppercase tracking-[0.25em] text-primary-600 dark:text-primary-400 mb-4">Product</p> <h1 class="text-4xl md:text-5xl font-heading font-extrabold text-slate-900 dark:text-white mb-6">
Koleksi souvenir kantor yang siap memperkuat branding Anda.
</h1> <p class="text-xl text-slate-600 dark:text-slate-400 leading-relaxed max-w-3xl mx-auto">
Pilih paket yang paling sesuai untuk tim, klien, seminar, atau acara resmi dengan desain yang elegan dan kualitas premium.
</p> </div> </section> ${renderComponent($$result2, "Pricing", $$Pricing, { "products": products })} ${renderComponent($$result2, "FAQ", $$FAQ, {})} ` })}`;
}, "D:/zenix-master/src/pages/product.astro", void 0);

const $$file = "D:/zenix-master/src/pages/product.astro";
const $$url = "/product/";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Product,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
