import { c as createComponent } from './astro-component_BUtl5qcv.mjs';
import 'piccolore';
import { v as maybeRenderHead, l as addAttribute, D as renderTemplate } from './entrypoint_BltK55eS.mjs';
import 'clsx';

const $$FAQ = createComponent(($$result, $$props, $$slots) => {
  const faqs = [
    {
      question: "Apakah bisa pesan dalam jumlah banyak?",
      answer: "Tentu. Kami menerima pesanan bulk untuk acara perusahaan, seminar, dan kebutuhan hadiah karyawan dalam jumlah besar."
    },
    {
      question: "Apakah bisa custom logo dan warna brand?",
      answer: "Ya. Kami menyediakan kustomisasi logo, nama perusahaan, warna brand, dan desain sesuai kebutuhan Anda."
    },
    {
      question: "Berapa lama proses produksi?",
      answer: "Waktu produksi tergantung jumlah pesanan dan jenis item, tetapi kami biasanya memberi estimasi yang jelas sebelum proses dimulai."
    },
    {
      question: "Apakah tersedia pengiriman ke luar kota?",
      answer: "Ya. Kami membantu pengiriman ke berbagai kota dan bekerja sama dengan layanan logistik yang andal."
    },
    {
      question: "Item apa saja yang tersedia?",
      answer: "Kami menyediakan notebook, tumbler, tote bag, box gift, dan berbagai item kantor yang bisa disesuaikan untuk kebutuhan branding."
    }
  ];
  return renderTemplate`${maybeRenderHead()}<section class="py-32 bg-white dark:bg-[#09090b] relative overflow-hidden"> <div class="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl relative z-10"> <div class="text-center mb-16 reveal-on-scroll"> <h2 class="text-4xl md:text-5xl font-heading font-extrabold text-slate-900 dark:text-white mb-6">Pertanyaan yang sering diajukan</h2> <p class="text-xl text-slate-600 dark:text-slate-400">
Informasi singkat tentang pesanan, customisasi, dan layanan souvenir kantor kami.
</p> </div> <div class="space-y-4"> ${faqs.map((faq, index) => renderTemplate`<details class="group glass-panel rounded-2xl [&_summary::-webkit-details-marker]:hidden reveal-on-scroll"${addAttribute(`transition-delay: ${index * 50}ms;`, "style")}> <summary class="flex cursor-pointer items-center justify-between gap-1.5 p-6 text-slate-900 dark:text-white font-medium"> <h3 class="text-lg font-heading font-bold">${faq.question}</h3> <span class="relative h-5 w-5 shrink-0 text-slate-500 dark:text-slate-400 group-open:text-primary-600 dark:group-open:text-primary-400 transition-colors"> <svg xmlns="http://www.w3.org/2000/svg" class="absolute inset-0 h-5 w-5 opacity-100 group-open:opacity-0 transition-opacity" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"> <path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4"></path> </svg> <svg xmlns="http://www.w3.org/2000/svg" class="absolute inset-0 h-5 w-5 opacity-0 group-open:opacity-100 transition-opacity" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"> <path stroke-linecap="round" stroke-linejoin="round" d="M20 12H4"></path> </svg> </span> </summary> <div class="px-6 pb-6 text-slate-600 dark:text-slate-400 leading-relaxed"> <p>${faq.answer}</p> </div> </details>`)} </div> </div> </section>`;
}, "D:/zenix-master/src/components/FAQ.astro", void 0);

export { $$FAQ as $ };
