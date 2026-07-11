import { c as createComponent } from './astro-component_h71figBF.mjs';
import 'piccolore';
import { y as renderComponent, D as renderTemplate, v as maybeRenderHead } from './entrypoint_oOETPqO6.mjs';
import { $ as $$BaseLayout } from './BaseLayout_Ds0RAdCB.mjs';
import { $ as $$Pricing$1 } from './Pricing_Ch1n8oEQ.mjs';
import { $ as $$FAQ } from './FAQ_DGwVw-nE.mjs';

const $$Pricing = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, { "title": "Product", "description": "Produk souvenir kantor premium untuk branding perusahaan dan hadiah bisnis." }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<div class="bg-slate-50 dark:bg-[#0c0c0f] border-b border-slate-200 dark:border-slate-800 py-16 md:py-24 transition-colors"> <div class="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl text-center"> <h1 class="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4">Produk Souvenir Kantor</h1> <p class="text-xl text-slate-600 dark:text-slate-400">
Temukan pilihan item yang cocok untuk hadiah karyawan, client gift, dan keperluan acara perusahaan.
</p> </div> </div> ${renderComponent($$result2, "PricingComponent", $$Pricing$1, {})} ${renderComponent($$result2, "FAQ", $$FAQ, {})} ` })}`;
}, "D:/zenix-master/src/pages/pricing.astro", void 0);

const $$file = "D:/zenix-master/src/pages/pricing.astro";
const $$url = "/pricing/";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Pricing,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
