import { c as createComponent } from './astro-component_DpzMywvj.mjs';
import 'piccolore';
import { y as renderComponent, D as renderTemplate, v as maybeRenderHead, l as addAttribute } from './entrypoint_DGjvZYed.mjs';
import { $ as $$BaseLayout, a as $$Button, b as resolvePath } from './BaseLayout_CJkXVaXa.mjs';
import { R as REPOSITORY_URL } from './config_TXl45A0Z.mjs';

const $$Signup = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, { "title": "Daftar", "description": "Buat akun untuk konsultasi pesanan souvenir kantor premium sesuai kebutuhan perusahaan Anda." }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<section class="min-h-[calc(100vh-4rem)] bg-white py-16 transition-colors dark:bg-[#09090b] md:py-24"> <div class="container mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_460px] lg:px-8"> <div class="max-w-2xl"> <p class="mb-4 text-sm font-bold uppercase tracking-widest text-primary-600 dark:text-primary-400">Konsultasi pesanan</p> <h1 class="mb-6 font-heading text-4xl font-extrabold leading-tight tracking-tight text-slate-900 dark:text-white md:text-6xl">
Daftarkan perusahaan Anda untuk mulai memilih souvenir kantor terbaik.
</h1> <p class="text-lg leading-8 text-slate-600 dark:text-slate-400">
Setelah mendaftar, tim kami bisa membantu memilih desain, jumlah, dan paket yang paling sesuai dengan kebutuhan acara Anda.
</p> <div class="mt-8 flex flex-col gap-3 sm:flex-row"> ${renderComponent($$result2, "Button", $$Button, { "href": resolvePath("/#product"), "variant": "primary" }, { "default": ($$result3) => renderTemplate`Lihat Paket` })} ${renderComponent($$result2, "Button", $$Button, { "href": resolvePath("/login/"), "variant": "outline" }, { "default": ($$result3) => renderTemplate`Sudah Punya Akun` })} </div> </div> <div class="glass-panel rounded-2xl p-6 shadow-xl shadow-slate-900/5 dark:shadow-black/20 sm:p-8"> <div class="mb-6 rounded-xl border border-primary-200 bg-primary-50 px-4 py-3 text-sm text-primary-800 dark:border-primary-900/60 dark:bg-primary-950/40 dark:text-primary-200">
Isi detail perusahaan Anda untuk menerima rekomendasi souvenir kantor yang tepat.
</div> <h2 class="mb-6 font-heading text-2xl font-bold text-slate-900 dark:text-white">Buat akun</h2> <form class="space-y-5"${addAttribute(REPOSITORY_URL, "action")} method="get"> <div> <label for="name" class="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">Nama</label> <input id="name" name="name" type="text" autocomplete="name" class="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition-colors placeholder:text-slate-400 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-white" placeholder="Nama perusahaan atau Anda"> </div> <div> <label for="email" class="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">Email</label> <input id="email" name="email" type="email" autocomplete="email" class="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition-colors placeholder:text-slate-400 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-white" placeholder="email@perusahaan.com"> </div> <div> <label for="password" class="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">Kata sandi</label> <input id="password" name="password" type="password" autocomplete="new-password" class="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition-colors placeholder:text-slate-400 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-white" placeholder="Buat kata sandi"> </div> ${renderComponent($$result2, "Button", $$Button, { "type": "submit", "class": "w-full" }, { "default": ($$result3) => renderTemplate`Daftar` })} </form> <p class="mt-6 text-center text-sm text-slate-500 dark:text-slate-400">
Sudah punya akun?
<a${addAttribute(resolvePath("/login/"), "href")} class="font-medium text-primary-600 hover:text-primary-500 dark:text-primary-400">Masuk</a> </p> </div> </div> </section> ` })}`;
}, "D:/zenix-master/src/pages/signup.astro", void 0);

const $$file = "D:/zenix-master/src/pages/signup.astro";
const $$url = "/signup/";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Signup,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
