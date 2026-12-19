+++
title = "What Belongs in a Shared Hugo SEO Module"
slug = "what-belongs-in-a-shared-hugo-seo-module"
date = "2026-12-20T02:00:00+13:00"
draft = false
description = "How I extracted a small Hugo SEO module from two live sites without turning site-specific content into a generic plugin."
summary = "A shared Hugo module is useful when two real sites need the same maintenance. The hard part is deciding what must stay in each site."
tags = ["Hugo", "technical SEO", "open source", "software architecture", "AI discovery"]
priority = true
priority_topics = ["tech"]
+++

I maintain two article sites with Hugo: one in English and one in French. They use different content and language settings, but the same author identity and many of the same publishing needs.

I wanted the sites to make their canonical URLs, authorship, social previews and article structure clear to search engines and people sharing links. I also wanted a practical way to help text-based discovery tools find the main pages and recent articles.

The first question was whether to build a reusable Hugo extension under my name. Hugo calls this kind of extension a module or theme component. The more important question was what deserved to be shared.

## I started with the sites, not a package

Before extracting anything, I worked from clean copies of the latest site repositories and checked their existing templates, content and build workflows. Both sites already had useful SEO pieces. The shared work needed to improve what was there without changing article URLs or rewriting the articles.

That review found ordinary maintenance issues as well as missing metadata. Some taxonomy labels produced duplicate output paths. One social image file was only a placeholder. The English crawler file pointed to the old source domain, and its `llms.txt` contained crawler instructions rather than a useful guide to the site's content.

I fixed and deployed those site-level issues first. Only after the templates worked on both sites did I pull out the common parts. This kept the module grounded in two actual Hugo builds instead of a list of features that might be useful someday.

## The shared part is smaller than the websites

The module at [github.com/pH-7/hugo-seo-discovery](https://github.com/pH-7/hugo-seo-discovery) provides templates for:

- canonical, Open Graph and X/Twitter metadata;
- JSON-LD that connects the page, publication and author;
- a visible author byline, breadcrumb and related article links;
- a `robots.txt` that points to Hugo's sitemap;
- a generated `llms.txt` with the site's purpose, topics and recent article links.

Each website still owns its language, title, article copy, social image, image description, verified profiles, companion-site link and topic description. The English site sets `en_US`; the French site sets `fr_FR`. They have their own canonical URLs and are not marked as translations of each other. Similar topics do not prove that pages are translated equivalents, so I did not add `hreflang` between them.

The JSON-LD uses one `Person` identity at [pierrehenry.dev](https://pierrehenry.dev), with the visible name Pierre-Henry and the full name Pierre-Henry Soria on article bylines. Its `sameAs` links are limited to my GitHub and LinkedIn profiles. An article's structured image comes from an image visible in that article. The site-wide portrait is used for social previews where a better page-specific image is unavailable, but it is not presented as an image inside every article.

That distinction follows a useful rule: structured data should describe what a reader can actually see. Google says structured data must be relevant, accurate and representative of visible page content, and correctly implemented markup still does not guarantee a rich result. [Google's structured data guidelines](https://developers.google.com/search/docs/appearance/structured-data/sd-policies) explain the boundary.

## Why make it a Hugo module?

Hugo modules let a site import a versioned set of templates and other components. A site can keep its existing Bear Blog theme and layer the module alongside it. [Hugo's module documentation](https://gohugo.io/hugo-modules/use-modules/) covers the import model.

I released [v0.2.0](https://github.com/pH-7/hugo-seo-discovery/releases/tag/v0.2.0) and pinned that version in both sites. The sites record the dependency checksum and install Go in their build workflows. This makes upgrades explicit and lets each site keep using the same tested release until it chooses to update.

That does add a build dependency. A module is a poor trade if it saves a few copied lines but creates more release, compatibility and CI work than it removes. I kept this one small, used Hugo templates instead of adding runtime JavaScript, and included English and French fixtures so the shared behavior can be checked without either production site.

## What the module cannot promise

`robots.txt` can express crawl preferences. It cannot override a CDN, firewall, server error or account-level indexing setting. Google also distinguishes crawling from indexing: an accessible page may still not be indexed. Sitemaps and clear links help discovery, but they do not force inclusion. [Google's technical requirements](https://developers.google.com/search/docs/essentials/technical) make that distinction explicit.

`llms.txt` is a lightweight convention for exposing useful site references in Markdown. I generate it from the current Hugo content so the article list does not need to be updated by hand. I do not treat it as a ranking signal or a guarantee that an AI assistant will crawl or cite the site.

Likewise, schema markup makes relationships clearer, but it cannot create expertise, improve a weak article, or guarantee search features. The durable work remains accurate articles, useful internal links, stable URLs and maintenance that keeps the site healthy.

## What I would keep from this approach

I would only extract a module after the shared implementation has run on the real sites. I would keep author facts and language-specific wording in each site, pin releases instead of following a moving branch, and test the generated HTML as well as whether Hugo exits successfully.

The result is not a universal SEO system. It is a small set of templates I can maintain in one place and use consistently across two sites. If those sites stop needing the same behavior, I can revise or remove the dependency. For now, the release gives me a concrete example of how I approach the work: verify the problem, share only the stable part, and keep the limits visible.
