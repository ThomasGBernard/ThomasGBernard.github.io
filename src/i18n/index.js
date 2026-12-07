// English is the source language. it.json maps each English text to Italian.
// The language comes from the URL: /it/... is Italian, anything else English.
import italian from "./it.json";

export const lang = /^\/it(\/|$)/.test(window.location.pathname) ? "it" : "en";
export const basename = lang === "it" ? "/it" : "/";

export function t(text) {
  return lang === "it" && italian.hasOwnProperty(text) ? italian[text] : text;
}

// Translates every text of a content object, in place.
export function localize(node) {
  Object.keys(node).forEach((key) => {
    const value = node[key];
    if (typeof value === "string") node[key] = t(value);
    else if (value && typeof value === "object") localize(value);
  });
  return node;
}

// Address of the current page in the other language.
export function otherLanguageUrl() {
  const { pathname, search, hash } = window.location;
  const path =
    lang === "it" ? pathname.replace(/^\/it/, "") || "/" : `/it${pathname}`;
  return path + search + hash;
}

// An explicit choice wins over the browser language (see public/index.html).
export function rememberLanguage(choice) {
  try {
    window.localStorage.setItem("lang", choice);
  } catch (e) {
    // Storage blocked: the choice is simply not remembered
  }
}
