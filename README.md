# red-text

A lightweight Discourse plugin that renders every mention of **AliExpress**
(case-insensitive) in **red** across all posts and topics.

## How it works

- A JavaScript `decorateCooked` hook fires whenever Discourse renders a cooked
  post body.
- A `TreeWalker` scans all text nodes and wraps any occurrence of the word
  *aliexpress* in `<span class="aliexpress-highlight">`.
- A tiny stylesheet sets that span's color to `#e00`.

No server-side changes, no database migrations — it's purely a front-end
decoration.

## Installation

Add the plugin to your `app.yml` (or your admin plugin install page) using this
repository URL:

```
https://github.com/YOUR_USERNAME/discourse-red-text
```

## Site setting

| Setting | Default | Description |
|---|---|---|
| `red_text_enabled` | `true` | Enable or disable the plugin from **Admin → Settings**. |

## License

MIT
