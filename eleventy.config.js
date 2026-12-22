import { EleventyHtmlBasePlugin } from "@11ty/eleventy";
import { readFileSync } from "node:fs";

const site = JSON.parse(readFileSync("./src/_data/site.json", "utf8"));

export default function (config) {
  config.addPlugin(EleventyHtmlBasePlugin);
  config.addPassthroughCopy("src/img");
  config.addPassthroughCopy("src/fonts");
  config.addPassthroughCopy("src/*.{css,js}");

  const byOrder = (a, b) => (a.data.order ?? 999) - (b.data.order ?? 999);
  for (const name of ["refutations", "syllogisms", "notes"])
    config.addCollection(name, (c) => c.getFilteredByGlob(`src/${name}/*.md`).sort(byOrder));

  config.addFilter("where", (list, key, value) => list.filter((x) => (x.data ?? x)[key] === value));
  config.addFilter("named", (list, id) => list.find((x) => x.id === id));
  config.addFilter("bySlug", (list, slug) => list.find((x) => x.fileSlug === slug));
  config.addFilter("onTopic", (books, id) => books.filter((b) => b.topics.includes(id)));
  config.addFilter("limitTo", (list, n) => list.slice(0, n));
  config.addFilter("after", (list, url) => list[list.findIndex((x) => x.url === url) + 1]);

  // A misspelled topic, category or link stops the build instead of hiding the entry.
  config.addCollection("checks", (c) => {
    const ids = (k) => site[k].map((x) => x.id);
    const refs = c.getFilteredByGlob("src/refutations/*.md").map((x) => x.fileSlug);
    const need = (item, key, allowed) => {
      if (!allowed.includes(item.data[key]))
        throw new Error(`${item.inputPath}: ${key} is "${item.data[key]}", but must be one of: ${allowed.join(", ")}`);
    };
    for (const x of c.getFilteredByGlob("src/{refutations,syllogisms,notes}/*.md")) {
      need(x, "topic", ids("topics"));
      if (x.inputPath.includes("/refutations/")) need(x, "kind", ids("refutationKinds"));
      if (x.inputPath.includes("/notes/")) need(x, "category", ids("noteCategories"));
      if (x.data.related) need(x, "related", refs);
    }
    return [];
  });

  return { dir: { input: "src", output: "_site" }, markdownTemplateEngine: "njk", htmlTemplateEngine: "njk" };
}
