/*
 * Fails the build when an English text has no Italian translation in
 * src/i18n/it.json, or when it.json holds a translation nobody uses.
 * A text kept in English (proper noun, paper title) is listed with the same
 * value on both sides.
 */
const fs = require("fs");
const path = require("path");
const parser = require("@babel/parser");
const traverse = require("@babel/traverse").default;
const routes = require("./routes");

const SRC = path.join(__dirname, "..", "src");

// Content that is not displayed as translatable text
const SKIP_DECLARATIONS = [
  "settings",
  "socialMediaLinks",
  "skills",
  "competitiveSites",
  "projectsHeader",
];
// Properties holding addresses, file names, ids or styling
const SKIP_KEYS = /^(id|to|href|link|url|repo|icon|type|email|color|color_code|logo_path|profile_image_path|avatar_image_path|resumeLink|portfolio_repository|githubProfile|scholarLink|artistWebsite|certificate_link|company_url|website_link|location_map_link|languages)$/;

const used = new Set();
const add = (text) => {
  if (/\p{L}{2}/u.test(text)) used.add(text);
};

function parse(file) {
  return parser.parse(fs.readFileSync(file, "utf8"), {
    sourceType: "module",
    plugins: ["jsx", "classProperties"],
  });
}

function walk(dir) {
  for (const name of fs.readdirSync(dir)) {
    const file = path.join(dir, name);
    if (name === "assets" || name === "i18n") continue;
    if (fs.statSync(file).isDirectory()) walk(file);
    else if (name.endsWith(".js")) collect(file);
  }
}

function collect(file) {
  const isContent = /portfolio\.js$|content\.js$/.test(file);
  traverse(parse(file), {
    // t("...") calls, anywhere
    CallExpression(p) {
      const [arg] = p.node.arguments;
      if (p.node.callee.name === "t" && arg && arg.type === "StringLiteral") {
        add(arg.value);
      }
    },
    // Every text of the content files
    StringLiteral(p) {
      if (!isContent) return;
      if (p.parent.type === "ImportDeclaration") return;
      if (p.parent.type === "CallExpression") return;
      if (p.key === "key") return;
      const declaration = p.findParent((a) => a.isVariableDeclarator());
      if (!declaration) return;
      if (SKIP_DECLARATIONS.includes(declaration.node.id.name)) return;
      const skipped = p.findParent(
        (a) => a.isObjectProperty() && SKIP_KEYS.test(a.node.key.name)
      );
      if (!skipped) add(p.node.value);
    },
  });
}

walk(SRC);
routes.forEach((r) => {
  add(r.title);
  if (r.description) add(r.description);
});

const italian = JSON.parse(
  fs.readFileSync(path.join(SRC, "i18n", "it.json"), "utf8")
);
const missing = [...used].filter((text) => !italian.hasOwnProperty(text));
const unused = Object.keys(italian).filter((text) => !used.has(text));

if (process.argv.includes("--list")) {
  console.log(JSON.stringify(missing, null, 1));
  process.exit(0);
}
if (missing.length || unused.length) {
  missing.forEach((text) => console.error(`MISSING in it.json: ${text}`));
  unused.forEach((text) => console.error(`UNUSED in it.json: ${text}`));
  console.error(
    `\nItalian version out of date: ${missing.length} missing, ${unused.length} unused.`
  );
  process.exit(1);
}
console.log(`i18n: ${used.size} texts, Italian version up to date.`);
