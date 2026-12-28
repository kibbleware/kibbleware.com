import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";

const dist = join(import.meta.dirname, "..", "dist");
const pages = readdirSync(dist).filter((file) => file.endsWith(".html"));

function read(page: string): string {
  return readFileSync(join(dist, page), "utf8");
}

function fileFor(path: string): string {
  if (path === "/") return "index.html";
  return existsSync(join(dist, path)) ? path : `${path}.html`;
}

test("builds every page", () => {
  assert.deepEqual(pages.toSorted(), [
    "about.html",
    "index.html",
    "kakitome.html",
    "kotsu.html",
    "my-story.html",
    "papercut-tales.html",
  ]);
});

test("each page has its own title and marks itself in the menu", () => {
  const titles = pages.map((page) => /<title>(.*?)<\/title>/.exec(read(page)));
  assert.equal(new Set(titles.map((title) => title?.[1])).size, pages.length);
  for (const page of pages) {
    assert.equal(read(page).split('aria-current="page"').length - 1, 1, page);
  }
});

for (const page of pages) {
  test(`${page}: local links, anchors and images resolve`, () => {
    const urls = [...read(page).matchAll(/\s(?:href|src)="([^"]*)"/g)]
      .map((match) => match[1] ?? "")
      .filter((url) => !url.startsWith("https://"));
    assert.ok(urls.length > 0);
    for (const url of urls) {
      const [path = "", anchor] = url.split("#");
      assert.ok(path === "" || path.startsWith("/"), `not absolute: ${url}`);
      const file = path === "" ? page : fileFor(path);
      assert.ok(existsSync(join(dist, file)), `missing: ${url}`);
      if (anchor) assert.ok(read(file).includes(`id="${anchor}"`), url);
    }
  });
}

test("spaces links and bold phrases correctly", () => {
  for (const page of pages) {
    const joined = /[\p{L}.,!?](?:<(?:a|strong)[\s>]|<\/(?:a|strong)>\p{L})/u;
    const body = read(page).replace(/<(nav|header)[\s\S]*?<\/\1>/g, "");
    assert.equal(joined.exec(body)?.[0], undefined, page);
    const stray = /\s<\/(?:a|strong)>\s*[.,!?]|<\/(?:a|strong)>\s+[.,!?]/;
    assert.equal(stray.exec(body)?.[0], undefined, page);
  }
});

for (const app of ["papercut-tales", "kakitome", "kotsu"]) {
  test(`${app}: has a Read more button and a page with 3 to 5 screenshots`, () => {
    assert.match(read("index.html"), new RegExp(`<a[^>]*href="/${app}"`));
    const shots = [
      ...read(`${app}.html`).matchAll(/<img[^>]*src="\/images\/[^>]*>/g),
    ].map((match) => match[0]);
    assert.ok(shots.length >= 3 && shots.length <= 5, `${shots.length}`);
    for (const shot of shots) assert.match(shot, /\salt="[^"]+"/);
  });
}
