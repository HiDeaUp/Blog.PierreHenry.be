+++
title = "Both Pull Requests Passed. Why Does Drafts Still Say Two?"
slug = "two-tickets-one-draft"
date = "2026-12-30T23:17:09+00:00"
draft = false
description = "I tried two tickets in two Git worktrees. The merge was clean. Run the JavaScript example and see why the number beside Drafts is still wrong."
summary = "I archived one of my two articles. The list shows one and the counter says two. Which ticket would you reopen?"
tags = ["Git worktrees", "AI coding agents", "product engineering", "integration testing", "JavaScript"]
priority = true
priority_topics = ["tech"]
original_title = "How to Become a Top 1% Product & Server Engineer in the AI Era"
source_youtube = "https://www.youtube.com/watch?v=mB_eIaF_7S4"
+++

I’ve got two articles in my drafts. I archive one of them. I’ve got one left.

Would you mind explaining to me why I’ve still got a little two next to Drafts?

The funny thing is, if I show you what I asked for on each of the two tickets, I’d have a hard time finding fault with either of them.

I took a few notes for a recording on product engineering. One of the things I wanted to share with you was how you can have a couple of AI agents working in parallel. You’ve got one ticket in Linear, you’ve got another one, you work on two different branches. You could even have another agent writing your unit tests and one going through the different scenarios from the user’s point of view.

I’d like to try a little exercise with you before I give anybody else any work.

**Which of my two tickets would you reopen?**

{{< figure src="/images/blog/bridge-across-the-inlet.webp" alt="The green towers and cables of Lions Gate Bridge span the water in Vancouver, with the North Shore mountains in the background." title="Lions Gate Bridge, Vancouver" caption="I took this photo of Lions Gate Bridge in Vancouver while I was out for a walk on my own. I was listening to some super interesting podcasts and doing quite a bit of thinking myself! – Photo by Pierre-Henry" >}}

## You can have whichever ticket you fancy

Let’s take a very small example. I’m building a little application to write my articles. I’ve got two unfinished ones. I’d quite like to put one aside without publishing it or losing what I’ve written.

On the first ticket, I ask you to leave the archived articles out of my list of drafts. I’d still like to be able to get them back, thank you very much!

On the second one, I ask you to put the number of drafts beside the name of the menu item. At the moment I have to click on it to find out how many articles I’ve got in there.

You start both of them this morning. If you’re working locally with Git, you can use [two worktrees](https://git-scm.com/docs/git-worktree) to have the two branches checked out in separate directories. It’s quite handy. I can have a look at what you’re doing on one ticket without having to ask you to finish the other one first.

Now, just a little detail. The developer, or the coding agent for that matter, working on the counter can have a very good look at the way I list my drafts. Here it is, in JavaScript.

```js
const drafts = pages.filter(page => page.draft);
```

Bear in mind that when you start on the second ticket, the first one is still being developed. You look at that line, count the two drafts and off you go.

## Shall we try the two changes together?

Here’s the whole example. You can paste it into your JavaScript console. I’ll even give you the two articles.

```js
const pages = [
  { title: 'My first article', draft: true, archived: false },
  { title: 'My second article', draft: true, archived: true }
];

// First ticket, the list
const drafts = pages.filter(page => page.draft && !page.archived);

// Second ticket, the counter
const total = pages.filter(page => page.draft).length;

console.log(total, drafts.length);
```

Two and one.

I’m quite happy with what you’ve done on the first ticket. I can only see my first article. Beautiful!

As far as the person who did the second ticket is concerned, there are two articles and they’re both drafts. You can go through the two objects yourself. Did I finish writing the second article when I archived it? No. Have I published it? No. Is it still a draft? Well, yes, actually.

And that’s where I’d love you to interrupt me.

Pierre, when you click on that little two, how many articles do you expect to see?

One, of course. I’ve just archived the other one!

Well, there you go. I’ve just answered a question I hadn’t answered in either of the two tickets.

## I’d keep the first test that gave me two

I’d be a little bit careful about going through the tests and changing all the twos to ones. I’d quite happily keep a test that tells me I’ve still got two unfinished articles. I might be very keen to find the second one in my archives in six months’ time.

For this particular menu, provided I’ve got the complete list in memory as I have here, I’d replace the line calculating the total with this one.

```js
const total = drafts.length;
```

If I’ve only loaded the first ten results from an API, well, that’s a lovely way of telling me I’ve got ten articles on page one. I’d need the total for the same selection across all the pages.

Now I’d like the person going through the application to do something very simple. Archive the first article as well. How many are left? Can you still find both articles in the archives? Bring the second one back. Which article do you see when you click on Drafts?

By the way, if you ask an agent working on the first branch to do that last little exercise for you, it’s going to have a bit of difficulty telling you what the number beside Drafts is.

There’s no number on that branch!

That’s why I’d like to see those few lines running together before I give you my feedback. I tried the example in two separate Git worktrees. I put the line for the counter below the code for the list, leaving a blank line in between. Git merged the two changes without a conflict. I got my two and my one. After changing that line and running it again, I got one and one.

## Which one would I send back?

I’d open the ticket for the counter and change my own description. If I want to know how many unfinished articles I’ve written, the original calculation is correct. If I want to know what I’ll find when I click on that menu item, we’ve just seen why I need a different one.

One thing I’d put in the ticket, especially if I’m going to use another coding assistant tomorrow, is the example. Two unfinished articles. Archive one. Click on Drafts. The number you clicked on and the number of articles you can open should both be one. If the second one is the only one you can open, we’ve still got a little problem, haven’t we?

Here’s the check I’d add at the end of our example. Try it with the original counter first. Then change just the counter and archive the first article instead of the second one. You’ll get a lovely little one beside Drafts. See what the last line has to say about that.

```js
console.assert(total === 1, 'I expected one draft in the menu');
console.assert(drafts.length === total, 'Where’s my other draft?');
console.assert(drafts[0]?.title === 'My first article', 'Wrong article!');
```

I’d give that example to the agent reviewing the two changes together. I can use Claude Code today and Codex tomorrow. If I approve the two pull requests, though, who do you think is going to get the email from the person who’s lost an article?

I’m the one who wanted to save myself a click. And I’ve now got a lovely little counter I have to click on every single time to find out whether I can believe it.

I could spend quite a bit of time improving the instructions I give the coding agent. In this particular case, I think I’d start by improving the question I asked the person who wanted the counter.

That would be me, by the way.

---

Here’s a five-minute exercise for you. Pick a counter in [one of my open-source projects](https://github.com/pH-7) and write down the name of the first item you expect to see when you click on it. Can you get the number right and still open the wrong item? I’d love to see the two tickets you’d give me to reproduce it!
