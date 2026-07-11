import { c as createComponent } from './astro-component_DpzMywvj.mjs';
import 'piccolore';
import { v as maybeRenderHead, l as addAttribute, C as renderSlot, D as renderTemplate } from './entrypoint_DGjvZYed.mjs';
import 'clsx';

const $$Badge = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$props, $$slots);
  Astro2.self = $$Badge;
  const { variant = "primary", class: className = "" } = Astro2.props;
  const baseStyles = "inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold tracking-wide uppercase";
  const variants = {
    primary: "bg-primary-100 dark:bg-primary-900/30 text-primary-800 dark:text-primary-300 border border-primary-200 dark:border-primary-800",
    success: "bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 border border-green-200 dark:border-green-800",
    warning: "bg-amber-100 dark:bg-amber-900/30 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800",
    error: "bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300 border border-red-200 dark:border-red-800",
    neutral: "bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-300 border border-slate-200 dark:border-slate-700"
  };
  const combinedClasses = `${baseStyles} ${variants[variant]} ${className}`;
  return renderTemplate`${maybeRenderHead()}<span${addAttribute(combinedClasses, "class")}> ${renderSlot($$result, $$slots["default"])} </span>`;
}, "D:/zenix-master/src/components/Badge.astro", void 0);

export { $$Badge as $ };
