import { c as createComponent } from './astro-component_h71figBF.mjs';
import 'piccolore';
import { y as renderComponent, D as renderTemplate } from './entrypoint_oOETPqO6.mjs';
import { $ as $$BaseLayout } from './BaseLayout_Ds0RAdCB.mjs';
import { a as $$Hero, $ as $$Features, b as $$Testimonials } from './Testimonials_C2j4_vE7.mjs';
import { $ as $$Pricing } from './Pricing_Ch1n8oEQ.mjs';
import { $ as $$FAQ } from './FAQ_DGwVw-nE.mjs';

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
