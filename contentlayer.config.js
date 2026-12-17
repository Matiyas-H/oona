import { defineDocumentType, makeSource } from "contentlayer2/source-files";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";

// Finnish versions sit in content/fi/, mirroring content/ (content/fi/blog/x.mdx
// translates content/blog/x.mdx; scripts/i18n/translate-content.mjs writes
// them). `slug` is the page's path without a language, the same for both
// versions: lib/i18n localizeHref adds /fi for the Finnish one.
const withoutLang = (doc) => doc._raw.flattenedPath.replace(/^fi\//, "");

/** @type {import('contentlayer2/source-files').ComputedFields} */
const computedFields = {
  lang: {
    type: "string",
    resolve: (doc) => (doc._raw.flattenedPath.startsWith("fi/") ? "fi" : "en"),
  },
  slug: {
    type: "string",
    resolve: (doc) => `/${withoutLang(doc)}`,
  },
  slugAsParams: {
    type: "string",
    resolve: (doc) => withoutLang(doc).split("/").slice(1).join("/"),
  },
};

export const Post = defineDocumentType(() => ({
  name: "Post",
  filePathPattern: `{blog,fi/blog}/**/*.mdx`,
  contentType: "mdx",
  fields: {
    title: {
      type: "string",
      required: true,
    },
    description: {
      type: "string",
    },
    // The <title>, used as written (the " | Omnia Voice" template is not
    // added). For when the headline on the page is too long for a search
    // result, or not the words people search for.
    metaTitle: {
      type: "string",
    },
    // The meta description, when the description shown under the headline is
    // longer than a search result shows (about 155 characters).
    metaDescription: {
      type: "string",
    },
    date: {
      type: "date",
      required: true,
    },
    published: {
      type: "boolean",
      default: true,
    },
    image: {
      type: "string",
      required: false,
    },
    authors: {
      // Reference types are not embedded.
      // Until this is fixed, we can use a simple list.
      // type: "reference",
      // of: Author,
      type: "list",
      of: { type: "string" },
      required: true,
    },
  },
  computedFields,
}));

export const Author = defineDocumentType(() => ({
  name: "Author",
  filePathPattern: `authors/**/*.mdx`,
  contentType: "mdx",
  fields: {
    title: {
      type: "string",
      required: true,
    },
    description: {
      type: "string",
    },
    avatar: {
      type: "string",
      required: true,
    },
    twitter: {
      type: "string",
      required: true,
    },
  },
  computedFields,
}));

export const Page = defineDocumentType(() => ({
  name: "Page",
  filePathPattern: `{pages,fi/pages}/**/*.mdx`,
  contentType: "mdx",
  fields: {
    title: {
      type: "string",
      required: true,
    },
    description: {
      type: "string",
    },
    // The <title>, used as written (the " | Omnia Voice" template is not
    // added). For when the headline on the page is too long for a search
    // result, or not the words people search for.
    metaTitle: {
      type: "string",
    },
  },
  computedFields,
}));

export default makeSource({
  contentDirPath: "./content",
  documentTypes: [Page, Post, Author],
  mdx: {
    remarkPlugins: [remarkGfm],
    rehypePlugins: [
      rehypeSlug,
      [
        rehypePrettyCode,
        {
          theme: "github-dark",
          keepBackground: false,
          onVisitLine(node) {
            // Prevent lines from collapsing in `display: grid` mode, and allow empty lines to be copy/pasted
            if (node.children.length === 0) {
              node.children = [{ type: "text", value: " " }];
            }
          },
        },
      ],
      [
        rehypeAutolinkHeadings,
        {
          properties: {
            className: ["subheading-anchor"],
            ariaLabel: "Link to section",
          },
        },
      ],
    ],
  },
});
