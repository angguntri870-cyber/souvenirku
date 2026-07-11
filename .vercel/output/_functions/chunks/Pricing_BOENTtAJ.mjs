import { c as createComponent } from './astro-component_DpzMywvj.mjs';
import 'piccolore';
import { v as maybeRenderHead, l as addAttribute, y as renderComponent, D as renderTemplate } from './entrypoint_DGjvZYed.mjs';
import { a as $$Button, r as renderScript } from './BaseLayout_CJkXVaXa.mjs';
import { $ as $$Badge } from './Badge_DYeB0Dtc.mjs';

const $$Pricing = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$props, $$slots);
  Astro2.self = $$Pricing;
  const { products = [] } = Astro2.props;
  function formatPrice(price) {
    return price === "Custom" ? "Custom" : `Rp ${price}`;
  }
  return renderTemplate`${maybeRenderHead()}<section id="product" class="py-32 bg-slate-50 dark:bg-[#0c0c0f] border-t border-slate-200 dark:border-slate-800"> <div class="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10"> <div class="text-center max-w-3xl mx-auto mb-16 reveal-on-scroll"> <h2 class="text-4xl md:text-5xl font-heading font-extrabold text-slate-900 dark:text-white mb-6">Produk souvenir kantor yang siap dipakai</h2> <p class="text-xl text-slate-600 dark:text-slate-400 mb-10">
Pilih koleksi yang paling sesuai untuk tim, klien, dan acara perusahaan Anda.
</p> </div> <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto"> ${products.map((product, index) => renderTemplate`<div class="glass-panel rounded-3xl p-8 flex flex-col reveal-on-scroll"${addAttribute(`transition-delay: ${index * 100}ms;`, "style")}> ${product.badge ? renderTemplate`<div class="absolute -top-4 left-1/2 -translate-x-1/2"> ${renderComponent($$result, "Badge", $$Badge, { "variant": "primary", "class": "px-4 py-1.5 font-bold shadow-sm" }, { "default": ($$result2) => renderTemplate`${product.badge}` })} </div>` : null} <img${addAttribute(product.image, "src")}${addAttribute(product.title, "alt")} class="mb-6 h-48 w-full rounded-3xl object-cover"> <h3 class="text-2xl font-heading font-bold text-slate-900 dark:text-white mb-2">${product.title}</h3> <p class="text-slate-500 dark:text-slate-400 text-sm mb-8">${product.description}</p> <div class="mb-8"> <span class="text-5xl font-heading font-extrabold text-slate-900 dark:text-white">${formatPrice(product.price)}</span> <span class="text-slate-500 dark:text-slate-400 font-medium">${product.price === "Custom" ? "" : "/pcs"}</span> </div> ${renderComponent($$result, "Button", $$Button, { "variant": product.price === "Custom" ? "outline" : "primary", "class": "w-full mb-8" }, { "default": ($$result2) => renderTemplate`${product.buttonText}` })} <ul class="space-y-4 text-sm text-slate-600 dark:text-slate-300 flex-grow"> ${(product.features || []).map((feature) => renderTemplate`<li class="flex gap-3"><svg class="h-5 w-5 text-primary-500 dark:text-primary-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>${feature}</li>`)} </ul> </div>`)} </div> </div> </section> ${renderScript($$result, "D:/zenix-master/src/components/Pricing.astro?astro&type=script&index=0&lang.ts")}`;
}, "D:/zenix-master/src/components/Pricing.astro", void 0);

export { $$Pricing as $ };
