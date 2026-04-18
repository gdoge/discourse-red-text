import { withPluginApi } from "discourse/lib/plugin-api";

const ALIEXPRESS_REGEX = /\baliexpress\b/gi;

/**
 * Walks all text nodes inside an element and wraps any occurrence of
 * "aliexpress" (case-insensitive) in a <span class="aliexpress-highlight">.
 */
function highlightAliexpress(element) {
  if (!element) return;

  const walker = document.createTreeWalker(
    element,
    NodeFilter.SHOW_TEXT,
    {
      acceptNode(node) {
        // Skip text inside script / style tags and our own highlight spans.
        const parent = node.parentElement;
        if (!parent) return NodeFilter.FILTER_REJECT;
        const tag = parent.tagName.toUpperCase();
        if (tag === "SCRIPT" || tag === "STYLE") return NodeFilter.FILTER_REJECT;
        if (parent.classList.contains("aliexpress-highlight"))
          return NodeFilter.FILTER_REJECT;
        if (ALIEXPRESS_REGEX.test(node.nodeValue)) {
          ALIEXPRESS_REGEX.lastIndex = 0; // reset after test()
          return NodeFilter.FILTER_ACCEPT;
        }
        return NodeFilter.FILTER_SKIP;
      },
    }
  );

  const nodesToProcess = [];
  let node;
  while ((node = walker.nextNode())) {
    nodesToProcess.push(node);
  }

  nodesToProcess.forEach((textNode) => {
    const fragment = document.createDocumentFragment();
    let lastIndex = 0;
    let match;

    ALIEXPRESS_REGEX.lastIndex = 0;
    const text = textNode.nodeValue;

    while ((match = ALIEXPRESS_REGEX.exec(text)) !== null) {
      // Text before the match
      if (match.index > lastIndex) {
        fragment.appendChild(
          document.createTextNode(text.slice(lastIndex, match.index))
        );
      }
      // The highlighted word
      const span = document.createElement("span");
      span.className = "aliexpress-highlight";
      span.textContent = match[0];
      fragment.appendChild(span);

      lastIndex = ALIEXPRESS_REGEX.lastIndex;
    }

    // Remaining text after the last match
    if (lastIndex < text.length) {
      fragment.appendChild(document.createTextNode(text.slice(lastIndex)));
    }

    textNode.parentNode.replaceChild(fragment, textNode);
  });
}

export default {
  name: "red-text",

  initialize() {
    withPluginApi("0.8.31", (api) => {
      // Re-run highlighting whenever a post is rendered / cooked.
      api.decorateCooked(
        ($elem) => {
          highlightAliexpress($elem[0]);
        },
        { id: "red-text-aliexpress" }
      );
    });
  },
};
