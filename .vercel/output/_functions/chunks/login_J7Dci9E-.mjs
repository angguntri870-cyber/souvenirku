import { c as createComponent } from './astro-component_h71figBF.mjs';
import 'piccolore';
import { y as renderComponent, D as renderTemplate, v as maybeRenderHead, l as addAttribute } from './entrypoint_oOETPqO6.mjs';
import { $ as $$BaseLayout, a as $$Button, b as resolvePath } from './BaseLayout_Ds0RAdCB.mjs';
import { R as REPOSITORY_URL } from './config_TXl45A0Z.mjs';

const $$Login = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, { "title": "Masuk", "description": "Halaman pemesanan souvenir kantor yang siap membantu Anda memesan item branding perusahaan." }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<section class="min-h-[calc(100vh-4rem)] bg-slate-50 py-16 transition-colors dark:bg-[#09090b] md:py-24"> <div class="container mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_460px] lg:px-8"> <div class="max-w-2xl"> <p class="mb-4 text-sm font-bold uppercase tracking-widest text-primary-600 dark:text-primary-400">Layanan pemesanan</p> <h1 class="mb-6 font-heading text-4xl font-extrabold leading-tight tracking-tight text-slate-900 dark:text-white md:text-6xl">
Pesan souvenir kantor yang elegan untuk kebutuhan tim dan klien.
</h1> <p class="text-lg leading-8 text-slate-600 dark:text-slate-400">
Kami memudahkan Anda memilih item kantor yang nyaman dipakai, menarik secara visual, dan siap memperkuat citra perusahaan.
</p> <div class="mt-8 flex flex-col gap-3 sm:flex-row"> ${renderComponent($$result2, "Button", $$Button, { "href": resolvePath("/#product"), "variant": "primary" }, { "default": ($$result3) => renderTemplate`Lihat Produk` })} ${renderComponent($$result2, "Button", $$Button, { "href": resolvePath("/signup/"), "variant": "outline" }, { "default": ($$result3) => renderTemplate`Buat Pesanan` })} </div> </div> <div class="glass-panel rounded-2xl p-6 shadow-xl shadow-slate-900/5 dark:shadow-black/20 sm:p-8"> <div class="mb-6 rounded-xl border border-primary-200 bg-primary-50 px-4 py-3 text-sm text-primary-800 dark:border-primary-900/60 dark:bg-primary-950/40 dark:text-primary-200">
Silakan isi data untuk konsultasi pesanan souvenir kantor Anda.
</div> <h2 class="mb-6 font-heading text-2xl font-bold text-slate-900 dark:text-white">Masuk</h2> <form class="space-y-5"${addAttribute(REPOSITORY_URL, "action")} method="get"> <div> <label for="email" class="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">Email</label> <input id="email" name="email" type="email" autocomplete="email" class="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition-colors placeholder:text-slate-400 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-white" placeholder="nama@perusahaan.com"> </div> <div> <label for="password" class="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">Kata sandi</label> <input id="password" name="password" type="password" autocomplete="current-password" class="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition-colors placeholder:text-slate-400 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-white" placeholder="Masukkan kata sandi"> </div> <div class="flex items-center justify-between text-sm"> <label class="inline-flex items-center gap-2 text-slate-600 dark:text-slate-400"> <input type="checkbox" class="h-4 w-4 rounded border-slate-300 text-primary-600 focus:ring-primary-500 dark:border-slate-700 dark:bg-slate-900">
Ingat saya
</label> <a${addAttribute(resolvePath("/signup/"), "href")} class="font-medium text-primary-600 hover:text-primary-500 dark:text-primary-400">Buat akun</a> </div> ${renderComponent($$result2, "Button", $$Button, { "type": "submit", "class": "w-full" }, { "default": ($$result3) => renderTemplate`Lanjutkan` })} </form> </div> </div> </section> ` })}`;
}, "D:/zenix-master/src/pages/login.astro", void 0);

const $$file = "D:/zenix-master/src/pages/login.astro";
const $$url = "/login/";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Login,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
