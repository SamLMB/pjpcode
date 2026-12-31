const fs = require("fs");
const path = require("path");
const recipes = require("./recipes.js");

function extractIngredients(content) {
  const headingMatch = content.match(/^##\s+Ingr[ée]dients[^\r\n]*\r?\n/im);
  if (!headingMatch) return "";

  const start = headingMatch.index + headingMatch[0].length;
  const rest = content.slice(start);
  const nextHeading = rest.search(/\r?\n##\s+/);
  const section = nextHeading === -1 ? rest : rest.slice(0, nextHeading);

  return section
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => {
      if (!line) return false;
      if (
        line.startsWith("#") ||
        line.startsWith("!") ||
        line.startsWith("[![") ||
        line.startsWith("📄") ||
        line.startsWith(">")
      ) {
        return false;
      }
      if (/^\*[^*]+\*$/.test(line)) return false;
      return true;
    })
    .map((line) =>
      line
        .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
        .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
        .replace(/\*\*/g, "")
        .replace(/\*/g, "")
        .replace(/^[-*•\d.]+\s*/, "")
        .trim()
    )
    .filter((line) => line && !line.toLowerCase().startsWith("recette"))
    .join(", ");
}

module.exports = function () {
  const index = [];

  for (const r of recipes) {
    const pad = String(r.number).padStart(4, "0");
    const padNum = String(r.number).padStart(3, "0");
    const filePath = path.join(__dirname, "..", "pjpcode", "recipes", pad, "recipe.md");

    let title = r.title;
    let ingredients = "";

    if (fs.existsSync(filePath)) {
      const content = fs.readFileSync(filePath, "utf8");

      const titleMatch = content.match(/^title:\s*(?:"([^"]+)"|([^\r\n]+))$/m);
      if (titleMatch) {
        title = (titleMatch[1] || titleMatch[2]).trim();
      }

      ingredients = extractIngredients(content);
    }

    index.push({
      id: r.number,
      padNum: padNum,
      title: title,
      navTitle: r.title,
      ingredients: ingredients,
      href: r.href,
    });
  }

  return index;
};
