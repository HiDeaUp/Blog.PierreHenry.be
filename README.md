# Blog.PierreHenry.be

Minimal Hugo site for blog.pierrehenry.be, using the fantastic clean and [minimalist](https://medium.com/pierrewriter/%EF%B8%8Fim-a-minimalist-for-years-why-i-m-freaking-love-it-2f9f8ac8041) [hugo-bearblog](https://github.com/janraasch/hugo-bearblog) theme.

## What This Repo Contains

This site publishes Pierre-Henry's English articles with an emphasis on:

- Tech and software engineering
- Digital nomad work and travel
- Money and wealth
- Time management, tasks, productivity, and time blocking
- Entrepreneurship

The content import is automated from the source markdown archive at `~/Code/youtube-to-medium-blog-posts-automation/articles`.

## Local Development

Install Hugo first:

```bash
brew install hugo
```

Import the English articles into the Hugo content folder:

```bash
python3 scripts/import_articles.py --only-new --include-slug 'reviewed-slug'
```

Replace `reviewed-slug` with the slug of the source’s optimized title. For routine additions use `--only-new`. This also checks YouTube and Medium IDs, so a new headline cannot re-import an existing source. Review similar topics manually before publishing. Use `--clean` only when intentionally rebuilding the entire collection.

Run the site locally:

```bash
hugo server
```

Build the production site:

```bash
hugo build
```

## Content Rules

The importer keeps only English-ready markdown files with structured metadata, normalizes their Hugo front matter, removes duplicated opening headings, strips leftover promotional clutter, and promotes the target niches on the homepage via priority tags. It also rejects articles that violate the editorial style rules in `scripts/import_articles.py`, including em dashes.

## Founder

[![Pierre-Henry](https://s.gravatar.com/avatar/a210fe61253c43c869d71eaed0e90149?s=200 "Pierre-Henry - Software AI Engineer")](https://pierrehenry.dev)

**[Pierre-Henry Soria](https://pierrehenry.be)**. A passionate software AI engineer building intelligent systems to solve real-world problems.

☕️ Enjoying this project? [Buy me a coffee](https://ko-fi.com/phenry) to support more AI innovations!

[![BlueSky](https://img.shields.io/badge/BlueSky-000000?style=for-the-badge&logo=bluesky&logoColor=white)](https://bsky.app/profile/pierrehenry.dev "Follow Me on BlueSky")
[![@phenrysay](https://img.shields.io/badge/x-000000?style=for-the-badge&logo=x&logoColor=white)](https://x.com/phenrysay "Follow Me on X")
[![pH-7](https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white)](https://github.com/pH-7 "Follow Me on GitHub")
