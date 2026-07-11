import { c as createComponent } from './astro-component_BUtl5qcv.mjs';
import 'piccolore';
import { y as renderComponent, D as renderTemplate } from './entrypoint_BltK55eS.mjs';
import { $ as $$BaseLayout } from './BaseLayout_EOcBk0V0.mjs';
import { a as $$Hero, $ as $$Features, b as $$Testimonials } from './Testimonials_DyWlqHEx.mjs';
import { $ as $$Pricing } from './Pricing_CQv-1eP7.mjs';
import { $ as $$FAQ } from './FAQ_nnveEbhx.mjs';

const $$Index = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, { "title": "Souvenir Kantor", "description": "Souvenir kantor premium untuk branding perusahaan, hadiah karyawan, dan acara bisnis." }, { "default": ($$result2) => renderTemplate` ${renderComponent($$result2, "Hero", $$Hero, {})} ${renderComponent($$result2, "Features", $$Features, {})} ${renderComponent($$result2, "Testimonials", $$Testimonials, {})} ${renderComponent($$result2, "Pricing", $$Pricing, {})} ${renderComponent($$result2, "FAQ", $$FAQ, {})} ` })}`;
}, "D:/zenix-master/src/pages/index.astro", void 0);

const $$file = "D:/zenix-master/src/pages/index.astro";
const $$url = "";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Index,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
