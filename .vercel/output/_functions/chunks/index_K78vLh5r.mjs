import { c as createComponent } from './astro-component_BUtl5qcv.mjs';
import 'piccolore';
import { y as renderComponent, D as renderTemplate, v as maybeRenderHead, l as addAttribute } from './entrypoint_BltK55eS.mjs';
import { $ as $$BaseLayout, b as resolvePath } from './BaseLayout_EOcBk0V0.mjs';
import { $ as $$Badge } from './Badge_CDWyOSim.mjs';
import { g as getAllPosts } from './blog-db-supabase_BSeZ3awP.mjs';

const $$Index = createComponent(async ($$result, $$props, $$slots) => {
  const posts = await getAllPosts();
  const livePosts = posts.filter((post) => !post.draft);
  livePosts.sort((a, b) => b.pubDate.valueOf() - a.pubDate.valueOf());
  const postsWithAuthors = livePosts.map((post) => {
    const authorName = post.author || "Zenix Author";
    const authorInitials = authorName.split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]).join("").toUpperCase();
    return { ...post, authorName, authorInitials };
  });
  return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, { "title": "Blog", "description": "Latest updates, thoughts, and tutorials from the Zenix team." }, { "default": async ($$result2) => renderTemplate` ${maybeRenderHead()}<div class="bg-slate-50 dark:bg-[#0c0c0f] border-b border-slate-200 dark:border-slate-800 py-16 md:py-24"> <div class="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl text-center"> <h1 class="text-4xl md:text-5xl font-heading font-extrabold text-slate-900 dark:text-white mb-4">The Zenix Blog</h1> <p class="text-xl text-slate-600 dark:text-slate-400">
Insights, updates, and resources for SaaS founders and indie hackers.
</p> </div> </div> <div class="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 max-w-5xl"> <div class="grid grid-cols-1 md:grid-cols-2 gap-8"> ${postsWithAuthors.map((post) => renderTemplate`<a${addAttribute(resolvePath(`/blog/${post.id}/`), "href")} class="group block rounded-3xl border border-slate-200 dark:border-slate-800 overflow-hidden transition-all duration-300 hover:shadow-xl hover:border-primary-500"> <article class="bg-white dark:bg-slate-900 flex flex-col h-full"> ${post.image && renderTemplate`<div class="w-full h-64 sm:h-80 lg:h-96 overflow-hidden rounded-t-3xl"> <img${addAttribute(post.image, "src")}${addAttribute(post.title, "alt")} class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"> </div>`} <div class="p-8 flex flex-col h-full"> <div class="flex flex-wrap items-center gap-x-3 gap-y-2 mb-4 text-sm leading-6 text-slate-500 dark:text-slate-400"> <time${addAttribute(post.pubDate.toISOString(), "datetime")}> ${post.pubDate.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric"
  })} </time> <span class="w-1 h-1 rounded-full bg-slate-300 dark:bg-slate-700"></span> <span class="min-w-0 inline-flex items-center gap-2"> <span class="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary-100 text-[9px] font-bold text-primary-700 ring-1 ring-primary-200 dark:bg-primary-900/40 dark:text-primary-300 dark:ring-primary-800"> ${post.authorInitials} </span> <span>${post.authorName}</span> </span> </div> <h2 class="text-2xl font-heading font-bold text-slate-900 dark:text-white mb-3 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors"> ${post.title} </h2> <p class="text-slate-600 dark:text-slate-400 mb-6 flex-grow"> ${post.description} </p> <div class="flex flex-wrap gap-2 mb-6"> ${post.tags.map((tag) => renderTemplate`${renderComponent($$result2, "Badge", $$Badge, { "variant": "neutral" }, { "default": async ($$result3) => renderTemplate`${tag}` })}`)} </div> <span class="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-primary-600 dark:text-primary-400">
Baca Selengkapnya
<svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"> <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"></path> </svg> </span> </div> </article> </a>`)} </div> </div> ` })}`;
}, "D:/zenix-master/src/pages/blog/index.astro", void 0);

const $$file = "D:/zenix-master/src/pages/blog/index.astro";
const $$url = "/blog/";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Index,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
