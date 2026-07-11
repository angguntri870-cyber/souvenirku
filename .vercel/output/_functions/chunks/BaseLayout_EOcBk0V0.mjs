import { c as createComponent } from './astro-component_BUtl5qcv.mjs';
import 'piccolore';
import { n as createRenderInstruction, l as addAttribute, D as renderTemplate, y as renderComponent, C as renderSlot, v as maybeRenderHead, p as defineScriptVars, B as renderHead, K as unescapeHTML } from './entrypoint_BltK55eS.mjs';
import 'clsx';
import { B as BRAND_LOGO_TEXT, a as BRAND_NAME, N as NAV_LINKS, S as SITE_DESCRIPTION, b as FOOTER_LINKS, e as SOCIAL_LINKS, F as FOOTER_COPYRIGHT, d as SITE_URL, c as SITE_TITLE } from './config_TXl45A0Z.mjs';

async function renderScript(result, id) {
  const inlined = result.inlinedScripts.get(id);
  let content = "";
  if (inlined != null) {
    if (inlined) {
      content = `<script type="module">${inlined}</script>`;
    }
  } else {
    const resolved = await result.resolve(id);
    content = `<script type="module" src="${result.userAssetsBase ? (result.base === "/" ? "" : result.base) + result.userAssetsBase : ""}${resolved}"></script>`;
  }
  return createRenderInstruction({ type: "script", id, content });
}

const $$ClientRouter = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$props, $$slots);
  Astro2.self = $$ClientRouter;
  const { fallback = "animate" } = Astro2.props;
  return renderTemplate`<meta name="astro-view-transitions-enabled" content="true"><meta name="astro-view-transitions-fallback"${addAttribute(fallback, "content")}>${renderScript($$result, "D:/zenix-master/node_modules/astro/components/ClientRouter.astro?astro&type=script&index=0&lang.ts")}`;
}, "D:/zenix-master/node_modules/astro/components/ClientRouter.astro", void 0);

const $$Button = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$props, $$slots);
  Astro2.self = $$Button;
  const { href, variant = "primary", size = "md", class: className, ...props } = Astro2.props;
  const baseStyles = "inline-flex items-center justify-center font-medium rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 dark:focus:ring-offset-slate-900 active:scale-[0.98]";
  const variants = {
    primary: "bg-primary-600 dark:bg-primary-500 text-white hover:bg-primary-700 dark:hover:bg-primary-400 focus:ring-primary-500 shadow-sm",
    secondary: "bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-slate-100 focus:ring-slate-900 dark:focus:ring-white shadow-sm",
    outline: "border-2 border-slate-200 dark:border-slate-700 bg-transparent text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-800 focus:ring-slate-500",
    ghost: "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white focus:ring-slate-500"
  };
  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-2.5 text-base",
    lg: "px-8 py-3.5 text-lg"
  };
  const Element = href ? "a" : "button";
  const combinedClasses = `${baseStyles} ${variants[variant]} ${sizes[size]} ${className || ""}`;
  return renderTemplate`${renderComponent($$result, "Element", Element, { "href": href, "class": combinedClasses, ...props }, { "default": ($$result2) => renderTemplate` ${renderSlot($$result2, $$slots["default"])} ` })}`;
}, "D:/zenix-master/src/components/Button.astro", void 0);

function resolvePath(path) {
  if (path.startsWith("http") || path.startsWith("#")) {
    return path;
  }
  let base = "/";
  if (base.endsWith("/")) {
    base = base.slice(0, -1);
  }
  if (path.startsWith("/")) {
    return `${base}${path}`;
  }
  return path;
}

const $$Navbar = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${maybeRenderHead()}<header class="sticky top-0 z-[90] w-full transition-colors duration-300 glass-panel border-x-0 border-t-0 rounded-none shadow-sm pointer-events-auto"> <div class="container mx-auto px-4 sm:px-6 lg:px-8"> <div class="flex items-center justify-between h-16"> <!-- Logo --> <div class="flex-shrink-0"> <a${addAttribute(resolvePath("/"), "href")} class="flex items-center gap-2 group"> <div class="w-8 h-8 bg-primary-600 dark:bg-primary-500 rounded-lg flex items-center justify-center transition-transform group-hover:scale-105"> <span class="text-white font-bold text-xl leading-none">${BRAND_LOGO_TEXT}</span> </div> <span class="font-heading font-bold text-xl text-slate-900 dark:text-white transition-colors">${BRAND_NAME}</span> </a> </div> <!-- Desktop Navigation --> <nav class="hidden md:flex items-center gap-8"> ${NAV_LINKS.map((link) => renderTemplate`<a${addAttribute(resolvePath(link.href), "href")} class="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"> ${link.label} </a>`)} </nav> <!-- CTA Buttons & Theme Toggle (Desktop) --> <div class="hidden md:flex items-center gap-4"> <!-- Search Button --> <button onclick="window.toggleCommandPalette()" class="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white bg-slate-100 dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 transition-colors" aria-label="Search"> <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><path d="m21 21-4.3-4.3"></path></svg> <span>Search</span> <kbd class="hidden lg:inline-flex h-5 items-center gap-1 rounded border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 px-1.5 font-mono text-[10px] font-medium text-slate-400"> <span class="text-xs">⌘</span>K
</kbd> </button> <!-- Theme Toggle --> <button id="theme-toggle" data-theme-toggle type="button" class="p-2 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-primary-500 rounded-lg text-sm transition-colors" aria-label="Toggle theme"> <svg data-theme-dark-icon class="hidden w-5 h-5" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z"></path></svg> <svg data-theme-light-icon class="hidden w-5 h-5" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" fill-rule="evenodd" clip-rule="evenodd"></path></svg> </button> ${renderComponent($$result, "Button", $$Button, { "href": resolvePath("/signup/"), "variant": "primary", "size": "sm" }, { "default": ($$result2) => renderTemplate`Contact` })} </div> <!-- Mobile menu button & Theme toggle --> <div class="md:hidden flex items-center gap-2"> <button onclick="window.toggleCommandPalette()" class="p-2 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 focus:outline-none rounded-lg text-sm" aria-label="Search"> <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><path d="m21 21-4.3-4.3"></path></svg> </button> <button id="mobile-theme-toggle" data-theme-toggle type="button" class="p-2 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 focus:outline-none rounded-lg text-sm" aria-label="Toggle theme"> <svg data-theme-dark-icon class="hidden w-5 h-5" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z"></path></svg> <svg data-theme-light-icon class="hidden w-5 h-5" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" fill-rule="evenodd" clip-rule="evenodd"></path></svg> </button> <button id="mobile-menu-btn" class="p-2 rounded-md text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 focus:outline-none"> <span class="sr-only">Open main menu</span> <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path> </svg> </button> </div> </div> </div> <!-- Mobile menu --> <div id="mobile-menu" class="hidden md:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"> <div class="px-2 pt-2 pb-3 space-y-1 sm:px-3"> ${NAV_LINKS.map((link) => renderTemplate`<a${addAttribute(resolvePath(link.href), "href")} class="block px-3 py-2 rounded-md text-base font-medium text-slate-700 dark:text-slate-300 hover:text-primary-600 dark:hover:text-primary-400 hover:bg-slate-50 dark:hover:bg-slate-800"> ${link.label} </a>`)} <div class="mt-4 pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-col gap-2"> ${renderComponent($$result, "Button", $$Button, { "href": resolvePath("https://whatsapp.com"), "variant": "primary", "class": "w-full text-center" }, { "default": ($$result2) => renderTemplate`Contact` })} </div> </div> </div> </header> ${renderScript($$result, "D:/zenix-master/src/components/Navbar.astro?astro&type=script&index=0&lang.ts")}`;
}, "D:/zenix-master/src/components/Navbar.astro", void 0);

const $$Footer = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$props, $$slots);
  Astro2.self = $$Footer;
  const {
    brandName = BRAND_NAME,
    brandLogoText = BRAND_LOGO_TEXT,
    siteDescription = SITE_DESCRIPTION,
    footerLinks = FOOTER_LINKS,
    socialLinks = SOCIAL_LINKS,
    copyrightText
  } = Astro2.props;
  const copyright = copyrightText ?? FOOTER_COPYRIGHT;
  return renderTemplate`${maybeRenderHead()}<footer class="bg-white dark:bg-[#09090b] border-t border-slate-200 dark:border-slate-800 pt-16 pb-8 transition-colors"> <div class="container mx-auto px-4 sm:px-6 lg:px-8"> <div class="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-[minmax(280px,1.35fr)_repeat(3,minmax(140px,1fr))] lg:gap-10 mb-12"> <!-- Brand & Newsletter --> <div> <a${addAttribute(resolvePath("/"), "href")} class="flex items-center gap-2 mb-4"> <div class="w-8 h-8 bg-primary-600 dark:bg-primary-500 rounded-lg flex items-center justify-center"> <span class="text-white font-bold text-xl leading-none">${brandLogoText}</span> </div> <span class="font-heading font-bold text-xl text-slate-900 dark:text-white">${brandName}</span> </a> <p class="text-slate-600 dark:text-slate-400 text-sm mb-6"> ${siteDescription} </p> </div> <!-- Links --> ${footerLinks.map((group) => renderTemplate`<div> <h3 class="font-semibold text-slate-900 dark:text-white mb-4">${group.title}</h3> <ul class="space-y-3"> ${group.links.map((link) => renderTemplate`<li> <a${addAttribute(resolvePath(link.href), "href")} class="text-sm text-slate-600 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"> ${link.label} </a> </li>`)} </ul> </div>`)} </div> <div class="border-t border-slate-200 dark:border-slate-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4"> <p class="text-sm text-slate-500 dark:text-slate-400"> ${copyright} </p> <!-- Social Icons --> <div class="flex gap-4 text-slate-400 dark:text-slate-500"> <a${addAttribute(socialLinks.twitter, "href")} class="hover:text-slate-600 dark:hover:text-slate-300" target="_blank" rel="noopener noreferrer"> <span class="sr-only">Twitter</span> <svg class="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84"></path></svg> </a> <a${addAttribute(socialLinks.github, "href")} class="hover:text-slate-600 dark:hover:text-slate-300" target="_blank" rel="noopener noreferrer"> <span class="sr-only">GitHub</span> <svg class="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path fill-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clip-rule="evenodd"></path></svg> </a> </div> </div> </div> </footer>`;
}, "D:/zenix-master/src/components/Footer.astro", void 0);

var __freeze$1 = Object.freeze;
var __defProp$1 = Object.defineProperty;
var __template$1 = (cooked, raw) => __freeze$1(__defProp$1(cooked, "raw", { value: __freeze$1(raw || cooked.slice()) }));
var _a$1;
const $$CommandPalette = createComponent(async ($$result, $$props, $$slots) => {
  return renderTemplate(_a$1 || (_a$1 = __template$1(["", '<div id="command-palette" class="fixed inset-0 z-[100] hidden isolate overflow-y-auto p-4 sm:p-6 md:p-20" role="dialog" aria-modal="true"> <!-- Backdrop --> <div data-command-backdrop class="fixed inset-0 z-0 bg-slate-900/60 backdrop-blur-sm transition-opacity" aria-hidden="true"></div> <!-- Palette --> <div class="relative z-10 mx-auto max-w-2xl transform divide-y divide-slate-100 dark:divide-slate-800 overflow-hidden rounded-2xl bg-white dark:bg-slate-900 shadow-2xl ring-1 ring-slate-900/5 transition-all"> <div class="relative"> <svg class="pointer-events-none absolute left-4 top-3.5 h-5 w-5 text-slate-400" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"> <path fill-rule="evenodd" d="M9 3.5a5.5 5.5 0 100 11 5.5 5.5 0 000-11zM2 9a7 7 0 1112.452 4.391l3.328 3.329a.75.75 0 11-1.06 1.06l-3.329-3.328A7 7 0 012 9z" clip-rule="evenodd"></path> </svg> <input type="text" id="search-input" class="h-12 w-full border-0 bg-transparent pl-11 pr-4 text-slate-900 dark:text-white placeholder:text-slate-400 focus:ring-0 sm:text-sm" placeholder="Search for articles, updates, and more..." role="combobox" aria-expanded="false" aria-controls="options"> </div> <!-- Results list --> <ul class="max-h-96 scroll-py-3 overflow-y-auto p-3 hidden" id="search-results" role="listbox"> <!-- Results will be injected here --> </ul> <!-- Empty state / Help --> <div id="search-help" class="px-6 py-14 text-center sm:px-14"> <svg class="mx-auto h-6 w-6 text-slate-400" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true"> <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"></path> </svg> <p class="mt-4 text-sm text-slate-900 dark:text-white font-medium">No recent searches</p> <p class="mt-2 text-sm text-slate-500">Quickly find blog posts and product updates by typing.</p> </div> </div> </div> <script>(function(){', `
  // We use define:vars to pass the base path resolution to the client-side script
  
  function setupSearch() {
    const palette = document.getElementById('command-palette');
    const input = document.getElementById('search-input');
    const resultsList = document.getElementById('search-results');
    const helpState = document.getElementById('search-help');
    const backdrop = palette?.querySelector('[data-command-backdrop]');

    if (!palette || !input || !resultsList || !helpState) return;
    
    window.__zenixSearchIndex = window.__zenixSearchIndex || [];
    window.__zenixSearchLoaded = window.__zenixSearchLoaded || false;

    async function loadIndex() {
      if (window.__zenixSearchLoaded) return;
      try {
        const response = await fetch(\`\${resolvePath}search-index.json\`);
        window.__zenixSearchIndex = await response.json();
        window.__zenixSearchLoaded = true;

        const query = input.value.toLowerCase().trim();
        if (query) {
          renderResults(getMatches(query));
        }
      } catch (err) {
        console.error('Failed to load search index:', err);
      }
    }

    function getMatches(query) {
      return window.__zenixSearchIndex.filter(item => 
        item.title.toLowerCase().includes(query) || 
        item.description.toLowerCase().includes(query)
      );
    }

    function togglePalette() {
      const isHidden = palette.classList.contains('hidden');
      if (isHidden) {
        palette.classList.remove('hidden');
        loadIndex();
        input.focus();
        document.body.style.overflow = 'hidden';
      } else {
        palette.classList.add('hidden');
        document.body.style.overflow = '';
      }
    }

    window.toggleCommandPalette = togglePalette;

    if (!window.__zenixSearchKeyBound) {
      window.__zenixSearchKeyBound = true;
      window.addEventListener('keydown', (e) => {
        const activePalette = document.getElementById('command-palette');
        if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
          e.preventDefault();
          window.toggleCommandPalette?.();
        }
        
        if (e.key === 'Escape' && activePalette && !activePalette.classList.contains('hidden')) {
          window.toggleCommandPalette?.();
        }
      });
    }

    if (palette.dataset.searchBound === 'true') return;
    palette.dataset.searchBound = 'true';

    // Click backdrop to close
    palette.addEventListener('click', (e) => {
      if (e.target === palette || e.target === backdrop) {
        togglePalette();
      }
    });

    input.addEventListener('input', (e) => {
      const query = e.target.value.toLowerCase().trim();
      
      if (!query) {
        resultsList.classList.add('hidden');
        helpState.classList.remove('hidden');
        return;
      }

      renderResults(getMatches(query));
    });

    function renderResults(matches) {
      helpState.classList.add('hidden');
      resultsList.classList.remove('hidden');
      
      if (matches.length === 0) {
        resultsList.innerHTML = \`
          <li class="px-4 py-14 text-center sm:px-14">
            <p class="text-sm text-slate-500">No results found for that query.</p>
          </li>
        \`;
        return;
      }

      resultsList.innerHTML = matches.map((item, idx) => \`
        <li
          class="group cursor-pointer select-none rounded-xl p-3 hover:bg-primary-600 dark:hover:bg-primary-500 transition-colors"
          role="option"
          tabindex="-1"
        >
          <a href="\${resolvePath}\${item.slug.startsWith('/') ? item.slug.slice(1) : item.slug}" class="flex items-center">
            <div class="flex h-10 w-10 flex-none items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-800 group-hover:bg-white/20">
              <span class="text-xs font-bold text-slate-500 dark:text-slate-400 group-hover:text-white uppercase">\${item.type.charAt(0)}</span>
            </div>
            <div class="ml-4 flex-auto">
              <p class="text-sm font-medium text-slate-900 dark:text-white group-hover:text-white">\${item.title}</p>
              <p class="text-xs text-slate-500 dark:text-slate-400 group-hover:text-primary-100 line-clamp-1">\${item.description}</p>
            </div>
          </a>
        </li>
      \`).join('');
    }

  }

  // Setup on page load and view transition
  setupSearch();
  document.addEventListener('astro:page-load', setupSearch);
})();<\/script>`], ["", '<div id="command-palette" class="fixed inset-0 z-[100] hidden isolate overflow-y-auto p-4 sm:p-6 md:p-20" role="dialog" aria-modal="true"> <!-- Backdrop --> <div data-command-backdrop class="fixed inset-0 z-0 bg-slate-900/60 backdrop-blur-sm transition-opacity" aria-hidden="true"></div> <!-- Palette --> <div class="relative z-10 mx-auto max-w-2xl transform divide-y divide-slate-100 dark:divide-slate-800 overflow-hidden rounded-2xl bg-white dark:bg-slate-900 shadow-2xl ring-1 ring-slate-900/5 transition-all"> <div class="relative"> <svg class="pointer-events-none absolute left-4 top-3.5 h-5 w-5 text-slate-400" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"> <path fill-rule="evenodd" d="M9 3.5a5.5 5.5 0 100 11 5.5 5.5 0 000-11zM2 9a7 7 0 1112.452 4.391l3.328 3.329a.75.75 0 11-1.06 1.06l-3.329-3.328A7 7 0 012 9z" clip-rule="evenodd"></path> </svg> <input type="text" id="search-input" class="h-12 w-full border-0 bg-transparent pl-11 pr-4 text-slate-900 dark:text-white placeholder:text-slate-400 focus:ring-0 sm:text-sm" placeholder="Search for articles, updates, and more..." role="combobox" aria-expanded="false" aria-controls="options"> </div> <!-- Results list --> <ul class="max-h-96 scroll-py-3 overflow-y-auto p-3 hidden" id="search-results" role="listbox"> <!-- Results will be injected here --> </ul> <!-- Empty state / Help --> <div id="search-help" class="px-6 py-14 text-center sm:px-14"> <svg class="mx-auto h-6 w-6 text-slate-400" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true"> <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"></path> </svg> <p class="mt-4 text-sm text-slate-900 dark:text-white font-medium">No recent searches</p> <p class="mt-2 text-sm text-slate-500">Quickly find blog posts and product updates by typing.</p> </div> </div> </div> <script>(function(){', `
  // We use define:vars to pass the base path resolution to the client-side script
  
  function setupSearch() {
    const palette = document.getElementById('command-palette');
    const input = document.getElementById('search-input');
    const resultsList = document.getElementById('search-results');
    const helpState = document.getElementById('search-help');
    const backdrop = palette?.querySelector('[data-command-backdrop]');

    if (!palette || !input || !resultsList || !helpState) return;
    
    window.__zenixSearchIndex = window.__zenixSearchIndex || [];
    window.__zenixSearchLoaded = window.__zenixSearchLoaded || false;

    async function loadIndex() {
      if (window.__zenixSearchLoaded) return;
      try {
        const response = await fetch(\\\`\\\${resolvePath}search-index.json\\\`);
        window.__zenixSearchIndex = await response.json();
        window.__zenixSearchLoaded = true;

        const query = input.value.toLowerCase().trim();
        if (query) {
          renderResults(getMatches(query));
        }
      } catch (err) {
        console.error('Failed to load search index:', err);
      }
    }

    function getMatches(query) {
      return window.__zenixSearchIndex.filter(item => 
        item.title.toLowerCase().includes(query) || 
        item.description.toLowerCase().includes(query)
      );
    }

    function togglePalette() {
      const isHidden = palette.classList.contains('hidden');
      if (isHidden) {
        palette.classList.remove('hidden');
        loadIndex();
        input.focus();
        document.body.style.overflow = 'hidden';
      } else {
        palette.classList.add('hidden');
        document.body.style.overflow = '';
      }
    }

    window.toggleCommandPalette = togglePalette;

    if (!window.__zenixSearchKeyBound) {
      window.__zenixSearchKeyBound = true;
      window.addEventListener('keydown', (e) => {
        const activePalette = document.getElementById('command-palette');
        if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
          e.preventDefault();
          window.toggleCommandPalette?.();
        }
        
        if (e.key === 'Escape' && activePalette && !activePalette.classList.contains('hidden')) {
          window.toggleCommandPalette?.();
        }
      });
    }

    if (palette.dataset.searchBound === 'true') return;
    palette.dataset.searchBound = 'true';

    // Click backdrop to close
    palette.addEventListener('click', (e) => {
      if (e.target === palette || e.target === backdrop) {
        togglePalette();
      }
    });

    input.addEventListener('input', (e) => {
      const query = e.target.value.toLowerCase().trim();
      
      if (!query) {
        resultsList.classList.add('hidden');
        helpState.classList.remove('hidden');
        return;
      }

      renderResults(getMatches(query));
    });

    function renderResults(matches) {
      helpState.classList.add('hidden');
      resultsList.classList.remove('hidden');
      
      if (matches.length === 0) {
        resultsList.innerHTML = \\\`
          <li class="px-4 py-14 text-center sm:px-14">
            <p class="text-sm text-slate-500">No results found for that query.</p>
          </li>
        \\\`;
        return;
      }

      resultsList.innerHTML = matches.map((item, idx) => \\\`
        <li
          class="group cursor-pointer select-none rounded-xl p-3 hover:bg-primary-600 dark:hover:bg-primary-500 transition-colors"
          role="option"
          tabindex="-1"
        >
          <a href="\\\${resolvePath}\\\${item.slug.startsWith('/') ? item.slug.slice(1) : item.slug}" class="flex items-center">
            <div class="flex h-10 w-10 flex-none items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-800 group-hover:bg-white/20">
              <span class="text-xs font-bold text-slate-500 dark:text-slate-400 group-hover:text-white uppercase">\\\${item.type.charAt(0)}</span>
            </div>
            <div class="ml-4 flex-auto">
              <p class="text-sm font-medium text-slate-900 dark:text-white group-hover:text-white">\\\${item.title}</p>
              <p class="text-xs text-slate-500 dark:text-slate-400 group-hover:text-primary-100 line-clamp-1">\\\${item.description}</p>
            </div>
          </a>
        </li>
      \\\`).join('');
    }

  }

  // Setup on page load and view transition
  setupSearch();
  document.addEventListener('astro:page-load', setupSearch);
})();<\/script>`])), maybeRenderHead(), defineScriptVars({ resolvePath: resolvePath("/") }));
}, "D:/zenix-master/src/components/CommandPalette.astro", void 0);

var __freeze = Object.freeze;
var __defProp = Object.defineProperty;
var __template = (cooked, raw) => __freeze(__defProp(cooked, "raw", { value: __freeze(cooked.slice()) }));
var _a;
const $$BaseLayout = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$props, $$slots);
  Astro2.self = $$BaseLayout;
  const {
    title,
    description = SITE_DESCRIPTION,
    image = "/og-image.png",
    type = "website",
    publishedDate,
    modifiedDate,
    author,
    hideNavbar = false,
    footer = {}
  } = Astro2.props;
  const defaultFooter = {
    brandName: BRAND_NAME,
    brandLogoText: BRAND_LOGO_TEXT,
    siteDescription: SITE_DESCRIPTION,
    footerLinks: FOOTER_LINKS,
    socialLinks: SOCIAL_LINKS
  };
  const mergedFooter = {
    ...defaultFooter,
    ...footer
  };
  const siteURL = SITE_URL.endsWith("/") ? SITE_URL : `${SITE_URL}/`;
  const canonicalPath = Astro2.url.pathname.endsWith("/") ? Astro2.url.pathname : `${Astro2.url.pathname}/`;
  const canonicalURL = new URL(canonicalPath, siteURL).href;
  const imageURL = new URL(image, siteURL).href;
  const fullTitle = `${title} | ${SITE_TITLE}`;
  const robotsContent = "index, follow";
  const structuredData = type === "article" ? {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: title,
    description,
    image: imageURL,
    url: canonicalURL,
    datePublished: publishedDate?.toISOString(),
    dateModified: (modifiedDate ?? publishedDate)?.toISOString(),
    author: author ? {
      "@type": "Person",
      name: author
    } : void 0,
    publisher: {
      "@type": "Organization",
      name: SITE_TITLE,
      logo: {
        "@type": "ImageObject",
        url: new URL("/favicon.svg", siteURL).href
      }
    }
  } : {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_TITLE,
    description,
    url: siteURL
  };
  return renderTemplate(_a || (_a = __template(['<html lang="en"> <head><meta charset="UTF-8"><meta name="viewport" content="width=device-width"><link rel="icon" type="image/svg+xml"', '><link rel="canonical"', '><link rel="sitemap"', '><meta name="generator"', '><meta name="description"', '><meta name="robots"', '><meta property="og:title"', '><meta property="og:description"', '><meta property="og:type"', '><meta property="og:url"', '><meta property="og:image"', '><meta property="og:site_name"', ">", "", '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:site" content="@farrosfr_"><meta name="twitter:title"', '><meta name="twitter:description"', '><meta name="twitter:image"', '><script type="application/ld+json">', "<\/script><title>", "</title>", "<!-- Dark Mode initialization script to prevent FOUC and preserve theme across routes --><script data-astro-rerun>\n      (() => {\n        const getPreferredTheme = () => {\n          if (typeof localStorage !== 'undefined' && localStorage.getItem('theme')) {\n            return localStorage.getItem('theme');\n          }\n          if (window.matchMedia('(prefers-color-scheme: dark)').matches) {\n            return 'dark';\n          }\n          return 'light';\n        };\n\n        const applyTheme = (theme, root = document.documentElement) => {\n          root.classList.toggle('dark', theme === 'dark');\n          window.localStorage.setItem('theme', theme);\n        };\n\n        applyTheme(getPreferredTheme());\n\n        if (!window.__zenixThemeBound) {\n          window.__zenixThemeBound = true;\n\n          document.addEventListener('astro:before-swap', (event) => {\n            const theme = localStorage.getItem('theme') || getPreferredTheme();\n            event.newDocument.documentElement.classList.toggle('dark', theme === 'dark');\n          });\n\n          document.addEventListener('astro:after-swap', () => {\n            applyTheme(localStorage.getItem('theme') || getPreferredTheme());\n          });\n\n          document.addEventListener('astro:page-load', () => {\n            applyTheme(localStorage.getItem('theme') || getPreferredTheme());\n          });\n        }\n      })();\n    <\/script>", '</head> <body class="flex flex-col min-h-screen bg-slate-50 text-slate-900 transition-colors duration-300 dark:bg-[#09090b] dark:text-slate-100"> ', " ", ' <main class="flex-grow"> ', " </main> ", " <!-- Global Intersection Observer for Scroll Animations --> ", " </body> </html>"])), addAttribute(resolvePath("/favicon.svg"), "href"), addAttribute(canonicalURL, "href"), addAttribute(resolvePath("/sitemap.xml"), "href"), addAttribute(Astro2.generator, "content"), addAttribute(description, "content"), addAttribute(robotsContent, "content"), addAttribute(fullTitle, "content"), addAttribute(description, "content"), addAttribute(type, "content"), addAttribute(canonicalURL, "content"), addAttribute(imageURL, "content"), addAttribute(SITE_TITLE, "content"), type === "article" && publishedDate && renderTemplate`<meta property="article:published_time"${addAttribute(publishedDate.toISOString(), "content")}>`, type === "article" && (modifiedDate ?? publishedDate) && renderTemplate`<meta property="article:modified_time"${addAttribute((modifiedDate ?? publishedDate)?.toISOString(), "content")}>`, addAttribute(fullTitle, "content"), addAttribute(description, "content"), addAttribute(imageURL, "content"), unescapeHTML(JSON.stringify(structuredData)), fullTitle, renderComponent($$result, "ClientRouter", $$ClientRouter, {}), renderHead(), renderComponent($$result, "CommandPalette", $$CommandPalette, {}), hideNavbar ? null : renderTemplate`${renderComponent($$result, "Navbar", $$Navbar, {})}`, renderSlot($$result, $$slots["default"]), renderComponent($$result, "Footer", $$Footer, { ...mergedFooter }), renderScript($$result, "D:/zenix-master/src/layouts/BaseLayout.astro?astro&type=script&index=0&lang.ts"));
}, "D:/zenix-master/src/layouts/BaseLayout.astro", void 0);

export { $$BaseLayout as $, $$Button as a, resolvePath as b, renderScript as r };
