import { c as createComponent } from './astro-component_BUtl5qcv.mjs';
import 'piccolore';
import { y as renderComponent, D as renderTemplate, v as maybeRenderHead } from './entrypoint_BltK55eS.mjs';
import { $ as $$BaseLayout, a as $$Button, b as resolvePath } from './BaseLayout_EOcBk0V0.mjs';

const $$404 = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, { "title": "Page Not Found", "description": "The page you are looking for does not exist." }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<div class="py-24 md:py-32 flex-grow flex items-center justify-center"> <div class="container mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-2xl"> <div class="text-primary-600 font-bold text-7xl md:text-9xl mb-6">404</div> <h1 class="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">Page not found</h1> <p class="text-lg text-slate-600 dark:text-slate-400 mb-10">
Sorry, we couldn't find the page you're looking for. It might have been moved or deleted.
</p> <div class="flex justify-center gap-4"> ${renderComponent($$result2, "Button", $$Button, { "href": resolvePath("/"), "variant": "primary", "size": "lg" }, { "default": ($$result3) => renderTemplate`Go back home` })} ${renderComponent($$result2, "Button", $$Button, { "href": resolvePath("/blog/"), "variant": "outline", "size": "lg" }, { "default": ($$result3) => renderTemplate`Read the blog` })} </div> </div> </div> ` })}`;
}, "D:/zenix-master/src/pages/404.astro", void 0);

const $$file = "D:/zenix-master/src/pages/404.astro";
const $$url = "/404/";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$404,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
