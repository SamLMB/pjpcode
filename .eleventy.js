module.exports = function (eleventyConfig) {
  // Format a number with leading zeros (e.g. 7 -> "007")
  eleventyConfig.addFilter("pad", (n, width = 3) =>
    String(n).padStart(width, "0")
  );

  // Pass through static assets we don't want Eleventy to template-process.
  eleventyConfig.addPassthroughCopy("pjpcode/**/*.html");
  eleventyConfig.addPassthroughCopy("pjpcode/**/*.pdf");
  eleventyConfig.addPassthroughCopy("pjpcode/**/*.docx");
  eleventyConfig.addPassthroughCopy("pjpcode/**/*.doc");
  eleventyConfig.addPassthroughCopy("pjpcode/**/*.jpg");
  eleventyConfig.addPassthroughCopy("pjpcode/**/*.png");
  eleventyConfig.addPassthroughCopy("pjpcode/**/*.css");
  eleventyConfig.addPassthroughCopy("pjpcode/**/*.xls");
  eleventyConfig.addPassthroughCopy("pjpcode/js/**/*.js");

  // Add lazy loading & async decoding to Markdown-rendered images.
  eleventyConfig.amendLibrary("md", (mdLib) => {
    const defaultImageRender =
      mdLib.renderer.rules.image ||
      ((tokens, idx, options, env, self) => self.renderToken(tokens, idx, options));

    mdLib.renderer.rules.image = (tokens, idx, options, env, self) => {
      const token = tokens[idx];
      if (token.attrIndex("loading") < 0) {
        token.attrPush(["loading", "lazy"]);
      }
      if (token.attrIndex("decoding") < 0) {
        token.attrPush(["decoding", "async"]);
      }
      return defaultImageRender(tokens, idx, options, env, self);
    };
  });

  // Repo-root files needed at the deployed root.
  eleventyConfig.addPassthroughCopy("index.html");
  eleventyConfig.addPassthroughCopy("CNAME");
  eleventyConfig.addPassthroughCopy(".nojekyll");

  return {
    dir: {
      input: ".",
      output: "_site",
      includes: "_includes",
      layouts: "_layouts",
      data: "_data",
    },
    // Only treat .md and .njk files as Eleventy templates. HTML is passthrough.
    templateFormats: ["md", "njk"],
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
};
