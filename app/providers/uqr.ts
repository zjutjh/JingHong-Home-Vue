import { defineProvider } from "@nuxt/image/runtime";
import { renderSVG } from "uqr";

export default defineProvider({
  supportsAlias: true,
  getImage(src) {
    if (!src || typeof src !== "string") {
      console.error("[uqr] Invalid src parameter:", src);
      return { url: "" };
    }

    return {
      url: `data:image/svg+xml;utf8,${encodeURIComponent(renderSVG(src))}`
    };
  }
});
