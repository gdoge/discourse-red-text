import { withPluginApi } from "discourse/lib/plugin-api";

// Non-global regex used only for testing whether a node contains the word.
const ALIEXPRESS_TEST = /\baliexpress\b/i;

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
        const parent = node.parentElement;
        if (!parent) return NodeFilter.FILTER_REJECT;
        const tag = parent.tagName.toUpperCase();
        if (tag === "SCRIPT" || tag === "STYLE") return NodeFilter.FILTER_REJECT;
        if (parent.classList.contains("aliexpress-highlight"))
          return NodeFilter.FILTER_REJECT;
        // Use the non-global regex for the test — no lastIndex side-effects.
        return ALIEXPRESS_TEST.test(node.nodeValue)
          ? NodeFilter.FILTER_ACCEPT
          : NodeFilter.FILTER_SKIP;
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
    // Create a fresh global regex per node to avoid any shared lastIndex state.
    const regex = /\baliexpress\b/gi;
    const text = textNode.nodeValue;
    let lastIndex = 0;
    let match;

    while ((match = regex.exec(text)) !== null) {
      if (match.index > lastIndex) {
        fragment.appendChild(
          document.createTextNode(text.slice(lastIndex, match.index))
        );
      }
      const span = document.createElement("span");
      span.className = "aliexpress-highlight";
      span.textContent = match[0];
      fragment.appendChild(span);
      lastIndex = regex.lastIndex;
    }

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
