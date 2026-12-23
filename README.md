# Sunspot

A personal blog about tech stories, odd gadgets and internet things worth a closer look, written by [Hasibur Rahman Sun](https://hasibur-sun.github.io/).

**[Visit the blog](https://hasibur-sun.github.io/MyBlogs/)** | [See every look and font](https://hasibur-sun.github.io/MyBlogs/looks/) | [Write a post](https://hasibur-sun.github.io/MyBlogs/write/)

Every article picks its own look and font, and has its own link to share. No ads and no tracking.

![The same article shown as covers in the five looks](docs/looks.jpg)

## Publish a post

1. Open the [writing page](https://hasibur-sun.github.io/MyBlogs/write/). Write the post and choose a look and font while you watch the preview.
2. Press **Publish on GitHub**, then **Commit changes** on the GitHub page that opens.
3. About a minute later the post is live at the link shown on the writing page:

   `https://hasibur-sun.github.io/MyBlogs/your-post-name/`

![The writing page, with look and font choices beside a live preview](docs/write.jpg)

To use your own pictures, upload them to [`assets/img`](assets/img) and type the file name on the writing page.

## Looks and fonts

| Look | Good for | Default font |
|---|---|---|
| `scrapbook` | Fun, nostalgic or weird internet topics | `playful` |
| `storybook` | Long stories, like the history of a gadget | `romantic` |
| `clean` | Everyday articles and explainers | `classic` |
| `feature` | Big trending stories and interviews | `newsprint` |
| `editorial` | Opinion pieces and monthly roundups | `elegant` |

Any look works with any font: `classic`, `elegant`, `newsprint`, `romantic`, `modern`, `playful`, `handwritten`, `typewriter`, `techy`.

## Write a post by hand

Add a file to `_posts` named `2026-12-24-your-post-name.md`:

```markdown
---
title: "Your title"
summary: "One line, shown under the title and in link previews"
look: feature
font: newsprint
tags: ["gadgets", "internet culture"]
image: "photo.jpg"
image_alt: "What the picture shows"
---

Your article, written in Markdown.
```

Only `title` is required.

## Change or delete a post

Open its file in `_posts` and use the pencil to edit it or the bin to delete it. Changing `look` or `font` keeps the same link. Renaming the file changes the link.

## Show the latest posts on another site

Published posts are listed in [`posts.json`](https://hasibur-sun.github.io/MyBlogs/posts.json). Paste this where the list should appear:

```html
<ul id="blog-posts"></ul>
<script>
fetch('https://hasibur-sun.github.io/MyBlogs/posts.json')
  .then(r => r.json())
  .then(posts => posts.slice(0, 5).forEach(p => {
    const a = document.createElement('a'), li = document.createElement('li');
    a.href = p.url; a.textContent = p.title; li.append(a);
    document.getElementById('blog-posts').append(li);
  }));
</script>
```

There is also an [RSS feed](https://hasibur-sun.github.io/MyBlogs/feed.xml).

## How it is built

The site uses [Jekyll](https://jekyllrb.com/) and is hosted on GitHub Pages, which rebuilds it after every commit.

| Path | What it holds |
|---|---|
| `_config.yml` | Blog name, tagline, author and address |
| `_posts` | Published articles |
| `_samples` | The sample article shown on the looks page |
| `_layouts`, `_includes` | Page templates |
| `assets/css` | One stylesheet per look, plus fonts and shared styles |
| `write` | The writing page |

To run it on your own computer, install Jekyll, run `jekyll serve` in this folder and open `http://localhost:4000/MyBlogs/`.

The fonts are open source and come from [Fontsource](https://fontsource.org/). The writing page uses [marked](https://marked.js.org/) for its preview.
