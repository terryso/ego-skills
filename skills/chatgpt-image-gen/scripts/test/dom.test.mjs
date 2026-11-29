import assert from "node:assert/strict";
import test from "node:test";
import { chatgptAct } from "../lib/dom.mjs";
import { createDocument, h } from "./dom-fixture.mjs";

function mount(children, href = "https://chatgpt.com/") {
  return createDocument(h("body", {}, children), { href, title: "ChatGPT" });
}

test("chatgptAct requires a document and ignores unknown operations", () => {
  const previous = globalThis.document;
  delete globalThis.document;
  assert.match(chatgptAct({ op: "probe" }).error, /document/);
  globalThis.document = previous;
  mount([h("textarea")]);
  assert.match(chatgptAct({ op: "nope" }).error, /unknown op/);
  const isolated = new Function(`return (${chatgptAct.toString()})`)();
  assert.equal(isolated({ op: "probe" }).composerCount, 1);
});

test("login is an account control, not the presence of a composer", () => {
  mount([
    h("textarea"),
    h("a", {}, ["Log in"]),
    h("button", {}, ["Sign up"]),
  ], "https://chatgpt.com/?token=secret");
  const wall = chatgptAct({ op: "probe" });
  assert.equal(wall.loginCta, true);
  assert.equal(wall.accountControl, false);
  assert.equal(wall.composerCount, 1);
  assert.equal(wall.url.includes("token"), false);
  assert.match(wall.url, /chatgpt\.com\/$/);

  mount([
    h("textarea"),
    h("button", { attrs: { "aria-label": "Open profile menu" } }, ["NEE"]),
  ]);
  const ready = chatgptAct({ op: "read" });
  assert.equal(ready.accountControl, true);
  assert.equal(ready.loginCta, false);

  mount([
    h("button", { attrs: { "aria-label": "Open profile menu" } }),
    h("a", {}, ["登录"]),
  ]);
  const both = chatgptAct({ op: "probe" });
  assert.equal(both.accountControl, true);
  assert.equal(both.loginCta, true);

  mount([h("button", { disabled: true }, ["Log in"])]);
  assert.equal(chatgptAct({ op: "probe" }).loginCta, false);
});

test("the composer must be the single visible field", () => {
  mount([]);
  assert.equal(chatgptAct({ op: "mark-composer" }).count, 0);
  mount([h("textarea", { hidden: true }), h("div", { editable: true, zero: true })]);
  assert.equal(chatgptAct({ op: "probe" }).composerCount, 0);
  mount([h("textarea"), h("div", { attrs: { role: "textbox" } })]);
  assert.equal(chatgptAct({ op: "mark-composer" }).count, 2);

  mount([h("textarea", { value: "" })]);
  const marked = chatgptAct({ op: "mark-composer" });
  assert.equal(marked.ok, true);
  assert.equal(chatgptAct({ op: "focus-composer" }).ok, true);
  globalThis.document.querySelector(marked.selector).value = "Create one image";
  assert.equal(chatgptAct({ op: "read-composer" }).value, "Create one image");

  mount([h("div", { editable: true })]);
  chatgptAct({ op: "mark-composer" });
  globalThis.document.querySelector("[data-ego-chatgpt-composer='1']").textContent = "from text";
  assert.equal(chatgptAct({ op: "read-composer" }).value, "from text");
  assert.equal(chatgptAct({ op: "focus-composer" }).ok, true);

  delete globalThis.document.querySelector("[data-ego-chatgpt-composer='1']");
  mount([h("p", {}, ["no field"])]);
  assert.equal(chatgptAct({ op: "focus-composer" }).ok, false);
  assert.equal(chatgptAct({ op: "read-composer" }).ok, false);
});

test("images ignore avatars and tiny thumbnails and keep assistant text", () => {
  const avatar = h("img", { attrs: { src: "https://chatgpt.com/avatar.png", alt: "avatar" }, naturalWidth: 128 });
  const tiny = h("img", { attrs: { src: "https://files.oaiusercontent.com/tiny.png" }, naturalWidth: 32 });
  const picture = h("img", {
    attrs: { src: "https://files.oaiusercontent.com/cup.png?sig=secret", alt: "cup" },
    naturalWidth: 1024,
  });
  const blob = h("img", { currentSrc: "blob:https://chatgpt.com/1", naturalWidth: 800 });
  const unknown = h("img", { attrs: { src: "https://openai.com/x.png", alt: "x" } });
  const assistant = h("div", { attrs: { "data-message-author-role": "assistant" } }, ["I can't create that"]);
  const hiddenText = h("span", { attrs: { "aria-hidden": "true" } }, ["secret"]);
  mount([avatar, tiny, picture, blob, unknown, assistant, hiddenText]);
  const snap = chatgptAct({ op: "read" });
  assert.equal(snap.images.length, 3);
  assert.match(snap.images[0].src, /cup\.png/);
  assert.match(snap.images[1].src, /^blob:/);
  assert.match(snap.assistantText, /can't create/);
  assert.match(snap.text, /can't create/);

  const broken = mount([h("textarea")]);
  broken.querySelectorAll = () => { throw new Error("bad selector"); };
  assert.equal(chatgptAct({ op: "probe" }).composerCount, 0);
});
