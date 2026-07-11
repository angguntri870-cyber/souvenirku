import { c as createComponent } from './astro-component_DpzMywvj.mjs';
import 'piccolore';
import { v as maybeRenderHead, y as renderComponent, D as renderTemplate, K as unescapeHTML, l as addAttribute } from './entrypoint_DGjvZYed.mjs';
import { b as resolvePath, a as $$Button } from './BaseLayout_CJkXVaXa.mjs';
import { $ as $$Badge } from './Badge_DYeB0Dtc.mjs';
import 'clsx';
import { $ as $$Image } from './_astro_assets_FBb8yfY0.mjs';

const $$Hero = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${maybeRenderHead()}<section id="home" class="relative pt-32 pb-32 lg:pt-48 lg:pb-40 overflow-hidden"> <div class="absolute inset-0 -z-10 bg-white dark:bg-[#09090b]"> <div class="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCI+CjxyZWN0IHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgZmlsbD0ibm9uZSI+PC9yZWN0Pgo8Y2lyY2xlIGN4PSIxIiBjeT0iMSIgcj0iMSIgZmlsbD0icmdiYSgwLDAsMCwwLjA1KSI+PC9jaXJjbGU+Cjwvc3ZnPg==')] dark:bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCI+CjxyZWN0IHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgZmlsbD0ibm9uZSI+PC9yZWN0Pgo8Y2lyY2xlIGN4PSIxIiBjeT0iMSIgcj0iMSIgZmlsbD0icmdiYSgyNTUsMjU1LDI1NSwwLjA1KSI+PC9jaXJjbGU+Cjwvc3ZnPg==')] [mask-image:linear-gradient(to_bottom,white,transparent)]"></div> <div class="absolute top-0 right-0 -translate-y-12 translate-x-1/3 w-[800px] h-[600px] bg-primary-400/20 dark:bg-primary-900/30 rounded-full blur-[120px] opacity-80 mix-blend-multiply dark:mix-blend-screen animate-pulse"></div> <div class="absolute bottom-0 left-0 translate-y-1/3 -translate-x-1/3 w-[600px] h-[500px] bg-accent-400/20 dark:bg-accent-900/30 rounded-full blur-[100px] opacity-80 mix-blend-multiply dark:mix-blend-screen"></div> </div> <div class="container mx-auto px-4 sm:px-6 lg:px-8 text-center reveal-on-scroll"> <div class="flex justify-center mb-8"> ${renderComponent($$result, "Badge", $$Badge, { "variant": "primary", "class": "px-4 py-1.5 text-sm border border-primary-200 dark:border-primary-800 backdrop-blur-md bg-white/50 dark:bg-primary-900/50" }, { "default": ($$result2) => renderTemplate` <span class="mr-2">🎁</span> Souvenir kantor premium
` })} </div> <h1 class="text-6xl sm:text-7xl lg:text-8xl font-heading font-extrabold tracking-tight text-slate-900 dark:text-white mb-8 max-w-5xl mx-auto leading-[1.1]">
Souvenir kantor yang elegan untuk <span class="text-gradient">momen bisnis Anda.</span> </h1> <p class="text-xl sm:text-2xl text-slate-600 dark:text-slate-400 mb-12 max-w-3xl mx-auto font-sans leading-relaxed">
Temukan merchandise kantor, hadiah karyawan, dan item branding yang nyaman dipakai serta siap memperkuat citra perusahaan.
</p> <div class="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20"> ${renderComponent($$result, "Button", $$Button, { "href": resolvePath("/product/"), "variant": "primary", "size": "lg", "class": "w-full sm:w-auto text-lg px-8 py-4 shadow-xl shadow-primary-500/20" }, { "default": ($$result2) => renderTemplate`
Lihat Produk
` })} ${renderComponent($$result, "Button", $$Button, { "href": resolvePath("/about/"), "variant": "outline", "size": "lg", "class": "w-full sm:w-auto text-lg px-8 py-4 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm" }, { "default": ($$result2) => renderTemplate`
Kenali Kami
` })} </div> </div> </section>`;
}, "D:/zenix-master/src/components/Hero.astro", void 0);

const $$Features = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${maybeRenderHead()}<section id="features" class="py-32 bg-slate-50 dark:bg-[#0c0c0f] border-y border-slate-200 dark:border-slate-800 relative overflow-hidden"> <div class="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-slate-200/50 via-transparent to-transparent dark:from-primary-900/10 dark:via-transparent dark:to-transparent"></div> <div class="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10"> <div class="text-center max-w-3xl mx-auto mb-20 reveal-on-scroll"> <h2 class="text-4xl md:text-5xl font-heading font-extrabold text-slate-900 dark:text-white mb-6">
Kenapa tim memilih <br><span class="text-slate-400 dark:text-slate-500">souvenir kantor kami.</span> </h2> <p class="text-xl text-slate-600 dark:text-slate-400 font-sans">
Setiap item dirancang agar nyaman dipakai, mudah dikustomisasi, dan cocok untuk hadiah karyawan, client gift, dan acara perusahaan.
</p> </div> <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto"> <div class="glass-panel rounded-3xl p-8 flex flex-col hover-glow reveal-on-scroll min-h-[320px] lg:min-h-0"> <div class="w-12 h-12 bg-primary-100 dark:bg-primary-900/40 text-primary-600 dark:text-primary-400 rounded-2xl flex items-center justify-center mb-6">${unescapeHTML(`<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v20"></path><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>`)}</div> <h3 class="text-xl font-heading font-bold text-slate-900 dark:text-white mb-3">Kustomisasi penuh</h3> <p class="text-slate-600 dark:text-slate-400 leading-relaxed">
Tambahkan logo, warna brand, dan pesan khusus agar souvenir terasa eksklusif dan sesuai identitas perusahaan Anda.
</p> </div> <div class="glass-panel rounded-3xl p-8 flex flex-col hover-glow reveal-on-scroll min-h-[320px] lg:min-h-0" style="transition-delay: 100ms;"> <div class="w-12 h-12 bg-accent-100 dark:bg-accent-900/40 text-accent-600 dark:text-accent-400 rounded-2xl flex items-center justify-center mb-6">${unescapeHTML(`<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 13l4 4L19 7"></path></svg>`)}</div> <h3 class="text-xl font-heading font-bold text-slate-900 dark:text-white mb-3">Kualitas premium</h3> <p class="text-slate-600 dark:text-slate-400 leading-relaxed">
Material yang tahan lama dan finishing rapi membuat setiap item cocok dipajang, dipakai, atau dibagikan.
</p> </div> <div class="glass-panel rounded-3xl p-8 flex flex-col hover-glow reveal-on-scroll min-h-[320px] lg:min-h-0" style="transition-delay: 200ms;"> <div class="w-12 h-12 bg-purple-100 dark:bg-purple-900/40 text-purple-600 dark:text-purple-400 rounded-2xl flex items-center justify-center mb-6">${unescapeHTML(`<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path></svg>`)}</div> <h3 class="text-xl font-heading font-bold text-slate-900 dark:text-white mb-3">Pilihan untuk semua acara</h3> <p class="text-slate-600 dark:text-slate-400 leading-relaxed">
Cocok untuk seminar, gathering, anniversary, launching product, dan kebutuhan hadiah rutin tim.
</p> </div> <div class="glass-panel rounded-3xl p-8 flex flex-col hover-glow reveal-on-scroll min-h-[320px] lg:min-h-0" style="transition-delay: 300ms;"> <div class="w-12 h-12 bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 rounded-2xl flex items-center justify-center mb-6">${unescapeHTML(`<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"></path><path d="M7 6V4h10v2"></path><path d="M5 6l1 14h12l1-14"></path></svg>`)}</div> <h3 class="text-xl font-heading font-bold text-slate-900 dark:text-white mb-3">Pengiriman cepat</h3> <p class="text-slate-600 dark:text-slate-400 leading-relaxed">
Proses produksi dan pengiriman yang teratur membantu acara Anda berjalan lancar tanpa hambatan.
</p> </div> </div> </div> </section>`;
}, "D:/zenix-master/src/components/Features.astro", void 0);

const $$Testimonials = createComponent(($$result, $$props, $$slots) => {
  const testimonials = [
    {
      quote: "Souvenir kantor yang kami terima terasa premium, rapi, dan sangat cocok untuk hadiah karyawan kami.",
      author: "Rina Sari",
      role: "HRD, PT Maju Persada",
      avatar: "https://i.pravatar.cc/150?u=rina"
    },
    {
      quote: "Proses pemesanan cepat, hasilnya konsisten, dan setiap item tetap menampilkan identitas brand kami dengan baik.",
      author: "Bimo Nugraha",
      role: "Marketing Lead, Studio Karya",
      avatar: "https://i.pravatar.cc/150?u=bimo"
    },
    {
      quote: "Kami memakai souvenir kantor ini untuk acara client gathering dan semua tamu memberi pujian karena tampilannya elegan.",
      author: "Lina Widya",
      role: "Event Coordinator, BrightLabs",
      avatar: "https://i.pravatar.cc/150?u=lina"
    }
  ];
  return renderTemplate`${maybeRenderHead()}<section id="about" class="py-32 bg-white dark:bg-[#09090b] relative overflow-hidden"> <div class="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/3 w-[500px] h-[500px] bg-primary-500/10 dark:bg-primary-500/5 rounded-full blur-[100px] mix-blend-multiply dark:mix-blend-screen pointer-events-none"></div> <div class="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10"> <div class="text-center max-w-3xl mx-auto mb-20 reveal-on-scroll"> <h2 class="text-4xl md:text-5xl font-heading font-extrabold text-slate-900 dark:text-white mb-6">Tentang souvenir kantor kami</h2> <p class="text-xl text-slate-600 dark:text-slate-400">
Kami membantu perusahaan menyiapkan hadiah, merchandise, dan item branding yang terasa personal, praktis, dan bernilai.
</p> </div> <div class="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto"> ${testimonials.map((t, index) => renderTemplate`<div class="glass-panel p-8 rounded-3xl flex flex-col h-full hover-glow reveal-on-scroll relative group"${addAttribute(`transition-delay: ${index * 100}ms;`, "style")}> <div class="absolute top-6 right-6 text-6xl text-slate-100 dark:text-slate-800/50 font-serif leading-none transform transition-transform group-hover:scale-110 group-hover:-rotate-12 duration-500">"</div> <div class="flex gap-1 text-accent-500 dark:text-accent-400 mb-6 relative z-10"> ${[1, 2, 3, 4, 5].map(() => renderTemplate`<svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 fill-current" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"></path></svg>`)} </div> <blockquote class="text-slate-700 dark:text-slate-300 text-lg mb-8 flex-grow relative z-10 font-medium leading-relaxed">
"${t.quote}"
</blockquote> <div class="flex items-center gap-4 relative z-10"> ${renderComponent($$result, "Image", $$Image, { "src": t.avatar, "alt": `Portrait of ${t.author}`, "width": 48, "height": 48, "class": "w-12 h-12 rounded-full border-2 border-slate-100 dark:border-slate-800 shadow-sm", "loading": "lazy" })} <div> <div class="font-bold text-slate-900 dark:text-white">${t.author}</div> <div class="text-sm text-slate-500 dark:text-slate-400">${t.role}</div> </div> </div> </div>`)} </div> </div> </section>`;
}, "D:/zenix-master/src/components/Testimonials.astro", void 0);

export { $$Features as $, $$Hero as a, $$Testimonials as b };
