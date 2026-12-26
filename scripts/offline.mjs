import { readFileSync, writeFileSync } from "node:fs";
const read = (path) => readFileSync("dist/" + path, "utf8");
const html = read("index.html")
  .replace("<body>", "<body data-offline>")
  .replace(
    /<link rel="stylesheet" href="\/([^"]+)">/g,
    (_, path) => "<style>" + read(path) + "</style>",
  )
  .replace(/<script type="module" src="\/([^"]+)"><\/script>/g, (_, path) =>
    path.includes("index.astro")
      ? '<script type="module">' + read(path) + "</script>"
      : "",
  )
  .replace(
    /<noscript>.*?<\/noscript>/,
    "<noscript>Enable JavaScript to explore Super SDE.</noscript>",
  );
if (!html.includes("THE CAPABILITY TESSERACT") || !html.includes("<style>"))
  throw Error("Run a root build first");
writeFileSync("preview.html", html);
