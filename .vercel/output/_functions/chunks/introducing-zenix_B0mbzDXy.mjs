import { o as createVNode, d as Fragment, _ as __astro_tag_component__ } from './entrypoint_BltK55eS.mjs';
import 'clsx';

const frontmatter = {
  "title": "Introducing Zenix",
  "description": "A closer look at the structure, content system, and design choices behind the Zenix Astro theme.",
  "pubDate": "2026-05-18T00:00:00.000Z",
  "author": "farros",
  "tags": ["release", "astro", "architecture"],
  "image": "/images/paket-welcome2.webp"
};
function getHeadings() {
  return [{
    "depth": 1,
    "slug": "a-practical-astro-theme-for-saas-websites",
    "text": "A Practical Astro Theme for SaaS Websites"
  }, {
    "depth": 2,
    "slug": "architectural-decisions",
    "text": "Architectural Decisions"
  }, {
    "depth": 3,
    "slug": "1-view-transitions-api",
    "text": "1. View Transitions API"
  }, {
    "depth": 3,
    "slug": "2-the-dark-mode-engine",
    "text": "2. The Dark Mode Engine"
  }, {
    "depth": 3,
    "slug": "3-the-bento-box-grid",
    "text": "3. The “Bento Box” Grid"
  }, {
    "depth": 2,
    "slug": "mdx-integration",
    "text": "MDX Integration"
  }, {
    "depth": 3,
    "slug": "supported-components",
    "text": "Supported Components"
  }, {
    "depth": 2,
    "slug": "conclusion",
    "text": "Conclusion"
  }];
}
function _createMdxContent(props) {
  const _components = {
    code: "code",
    h1: "h1",
    h2: "h2",
    h3: "h3",
    img: "img",
    p: "p",
    pre: "pre",
    span: "span",
    ...props.components
  }, {Callout} = _components;
  if (!Callout) _missingMdxReference("Callout");
  return createVNode(Fragment, {
    children: [createVNode(_components.h1, {
      id: "a-practical-astro-theme-for-saas-websites",
      children: "A Practical Astro Theme for SaaS Websites"
    }), "\n", createVNode(_components.p, {
      children: "Building a SaaS product is hard enough. A good starter should give you a useful structure, sensible defaults, and room to adapt the details to your product."
    }), "\n", createVNode(_components.p, {
      children: "Zenix is designed as a focused foundation for product websites: landing sections, pricing, blog content, changelog entries, and common UI patterns are all included."
    }), "\n", createVNode(_components.p, {
      children: createVNode(_components.img, {
        src: "/images/produk4paket.webp",
        alt: "Zenix screenshot"
      })
    }), "\n", createVNode(Callout, {
      type: "info",
      title: "The Zenix Philosophy",
      children: createVNode(_components.p, {
        children: "We believe that speed and beautiful design are not mutually exclusive. A theme should provide a rock-solid foundation, but get out of your way when you want to customize it."
      })
    }), "\n", createVNode(_components.h2, {
      id: "architectural-decisions",
      children: "Architectural Decisions"
    }), "\n", createVNode(_components.p, {
      children: "Zenix keeps the implementation close to Astro’s strengths: static output, content collections, MDX support, and small amounts of client-side JavaScript where interaction is needed."
    }), "\n", createVNode(_components.h3, {
      id: "1-view-transitions-api",
      children: "1. View Transitions API"
    }), "\n", createVNode(_components.p, {
      children: "Astro’s View Transitions give this static site the feeling of a Single Page Application (SPA). When you navigate between pages, there is no hard refresh. The browser paints the new DOM instantly."
    }), "\n", createVNode(Callout, {
      type: "success",
      title: "Zero Configuration",
      children: createVNode(_components.p, {
        children: "View transitions are enabled by default in Zenix. You don’t need to write a single line of JavaScript to get SPA-like routing."
      })
    }), "\n", createVNode(_components.h3, {
      id: "2-the-dark-mode-engine",
      children: "2. The Dark Mode Engine"
    }), "\n", createVNode(_components.p, {
      children: ["The theme includes a dedicated dark-mode color palette using Tailwind’s ", createVNode(_components.code, {
        children: "dark:"
      }), " variants. Backgrounds, borders, and text colors are tuned independently for light and dark mode."]
    }), "\n", createVNode(_components.pre, {
      class: "astro-code github-dark",
      style: {
        backgroundColor: "#24292e",
        color: "#e1e4e8",
        overflowX: "auto"
      },
      tabindex: "0",
      "data-language": "css",
      children: createVNode(_components.code, {
        children: [createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#6A737D"
            },
            children: "/* Example of our complex utility layering */"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#F97583"
            },
            children: "@layer"
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: " utilities {"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#B392F0"
            },
            children: "  .glass-panel"
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: " {"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: "    @"
          }), createVNode(_components.span, {
            style: {
              color: "#79B8FF"
            },
            children: "apply"
          }), createVNode(_components.span, {
            style: {
              color: "#79B8FF"
            },
            children: " bg-white"
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: "/70 "
          }), createVNode(_components.span, {
            style: {
              color: "#79B8FF"
            },
            children: "dark"
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: ":bg-slate-900/"
          }), createVNode(_components.span, {
            style: {
              color: "#79B8FF"
            },
            children: "70"
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: " backdrop-blur-xl "
          }), createVNode(_components.span, {
            style: {
              color: "#79B8FF"
            },
            children: "border"
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: " border-slate-200/"
          }), createVNode(_components.span, {
            style: {
              color: "#79B8FF"
            },
            children: "50"
          }), createVNode(_components.span, {
            style: {
              color: "#79B8FF"
            },
            children: " dark"
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: ":border-slate-800/"
          }), createVNode(_components.span, {
            style: {
              color: "#79B8FF"
            },
            children: "50"
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: " shadow-xl;"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: "  }"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: "}"
          })
        })]
      })
    }), "\n", createVNode(_components.h3, {
      id: "3-the-bento-box-grid",
      children: "3. The “Bento Box” Grid"
    }), "\n", createVNode(_components.p, {
      children: "The Features section uses a responsive bento-style grid. It keeps the layout expressive on larger screens while falling back to simpler stacked cards on smaller devices."
    }), "\n", createVNode(_components.h2, {
      id: "mdx-integration",
      children: "MDX Integration"
    }), "\n", createVNode(_components.p, {
      children: "This very blog post is written in MDX! That means we can interleave standard Markdown with complex Astro or React components."
    }), "\n", createVNode(Callout, {
      type: "warning",
      title: "Content Tip",
      children: createVNode(_components.p, {
        children: "Keep reusable components simple and focused. They should make content easier to read, not harder to maintain."
      })
    }), "\n", createVNode(_components.h3, {
      id: "supported-components",
      children: "Supported Components"
    }), "\n", createVNode(_components.p, {
      children: ["Currently, we ship with the highly versatile ", createVNode(_components.code, {
        children: "<Callout>"
      }), " component. You can pass ", createVNode(_components.code, {
        children: "type=\"info\" | \"warning\" | \"danger\" | \"success\""
      }), " to instantly change its appearance."]
    }), "\n", createVNode(Callout, {
      type: "danger",
      title: "Customization Note",
      children: createVNode(_components.p, {
        children: "Replace the sample content, links, and metadata before publishing your own site."
      })
    }), "\n", createVNode(_components.h2, {
      id: "conclusion",
      children: "Conclusion"
    }), "\n", createVNode(_components.p, {
      children: "Zenix is meant to be a starting point. Use the structure, adjust the copy, and shape the visual details around your own product."
    })]
  });
}
function MDXContent(props = {}) {
  const {wrapper: MDXLayout} = props.components || ({});
  return MDXLayout ? createVNode(MDXLayout, {
    ...props,
    children: createVNode(_createMdxContent, {
      ...props
    })
  }) : _createMdxContent(props);
}
function _missingMdxReference(id, component) {
  throw new Error("Expected " + ("component" ) + " `" + id + "` to be defined: you likely forgot to import, pass, or provide it.");
}

const url = "src/content/blog/introducing-zenix.mdx/";
const file = "D:/zenix-master/src/content/blog/introducing-zenix.mdx";
const Content = (props = {}) => MDXContent({
  ...props,
  components: { Fragment: Fragment, ...props.components, },
});
Content[Symbol.for('mdx-component')] = true;
Content[Symbol.for('astro.needsHeadRendering')] = !Boolean(frontmatter.layout);
Content.moduleId = "D:/zenix-master/src/content/blog/introducing-zenix.mdx";
__astro_tag_component__(Content, 'astro:jsx');

export { Content, Content as default, file, frontmatter, getHeadings, url };
