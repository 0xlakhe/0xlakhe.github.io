# 0xlakhe.github.io — personal portfolio

A hand-built, self-contained static site: `index.html` + `style.css` +
`script.js`. No build step, no framework, no external assets — everything
loads from this folder alone.

## How it is deployed

This folder is meant to become the GitHub repository **`0xlakhe.github.io`**
(username site). GitHub Pages serves it directly from the **root of the
`main` branch** — there is nothing to build and no folder to configure:

1. Create the repo `0xlakhe.github.io` (public) under the `0xlakhe` account.
2. Push the contents of this folder to its `main` branch.
3. In repo **Settings → Pages**, source = *Deploy from a branch*,
   branch = `main`, folder = `/ (root)`.
4. The site is then live at <https://0xlakhe.github.io>.

The custom domain `zxy.is-a.dev` (applied for separately, by PR to
`is-a-dev/register`) points at this site with a `CNAME` record to
`0xlakhe.github.io`.

## How to edit the content

Everything visible on the page is plain text in these files:

| Want to change… | Edit… |
| --- | --- |
| Headline, intro, about text | `index.html` — the `<section class="hero">` and `<section id="about">` blocks |
| Projects (title, description, links, language) | `index.html` — one `<li class="project-card">` per project in `<ol class="project-list">` |
| Skills list | `index.html` — the `<ul class="skill-list">` in the Skills section |
| Email / GitHub links (contact + hero) | `index.html` — search for `0xlakhe@gmail.com` and `github.com/0xlakhe` |
| Colours, layout, typography | `style.css` — colours live in the `:root` block at the top |
| Project filter behaviour | `script.js` (progressive enhancement — the page works without it) |

Adding a project: copy an existing `<li class="project-card">`, set
`data-language` to `python`, `go`, or `typescript`, and update the text and
the `https://github.com/0xlakhe/<repo>` links.

## Previewing locally

From this folder:

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Can the content change after the is-a.dev domain is approved?

Yes — freely, at any time. The is-a.dev registration only verifies that
`zxy.is-a.dev` resolves (via CNAME) to `0xlakhe.github.io` and that this is
a real personal site. Editing the text, projects, or design afterwards and
pushing to this repo is normal site ownership; it does not affect the
domain. Just keep the site a genuine personal portfolio — no placeholder
or copied-template content.
