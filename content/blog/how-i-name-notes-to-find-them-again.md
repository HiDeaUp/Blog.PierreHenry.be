+++
title = "I Knew the Name of the App. Why Couldn’t I Find My Own Note?"
slug = "how-i-name-notes-to-find-them-again"
date = "2026-12-29T22:31:09+00:00"
draft = false
description = "I searched for Forest and couldn’t find the link I’d saved. A MongoDB example shows how I’d name a technical note so I can find it again."
summary = "When I save an answer, I know the technical term. When a bug turns up again six months later, I might only remember what I saw on the screen."
tags = ["developer tools", "note-taking", "software engineering", "teaching", "MongoDB"]
priority = true
priority_topics = ["tech", "productivity"]
original_title = "The PRODUCTIVITY APPS you need FOREST, FLORA, FOCUSDOG"
source_medium = "https://medium.com/@phenrysay/76b67b3654e5"
source_youtube = "https://www.youtube.com/watch?v=3RAK64n3oLg"
+++

Forest. I knew the name of the application. I’d even saved the link. I was in the middle of showing you the applications I use to be more productive.

And there I was, trying to find my note.

I typed *Forest app*. I tried *Forest*. I knew there was a link in there somewhere. Eventually I found it. There it was, [forestapp.cc](https://forestapp.cc/).

Now, I can’t tell you exactly what happened with the search. Was it the way I’d saved the link? Was it what I’d typed in? I honestly don’t know. What I find quite amusing is that I had enough information to go and find the website again on the Internet. I was having a much harder time finding it on my own computer.

## What would you have called that note?

Let’s say you’re a software engineer. You’ve got a little issue with your application, you do a bit of research and come across a brilliant explanation. You save the page.

Six months later you’ve got exactly the same issue on another project. What are you going to type?

Personally, I’d be very impressed if you could remember the title of the article. Now, you might remember *exactly* what was happening in your application.

Here’s an example. Imagine you’re looking for a gym. You’re going through the search results and the last gym on page one appears again at the top of page two.

What would you call the note?

`MongoDB Documentation`?

That narrows it down a bit, doesn’t it?

I’d be much happier coming across a note called **The same gym turns up on two pages**. And funnily enough, if I’d saved it a few hours after solving the problem, I’d probably have called it something to do with pagination. By then, I’d have learnt the technical term I was missing when I started looking.

That’s the bit I find particularly interesting. The day I need my note again, I might be the chap I was *before* I read the article.

{{< figure src="/images/blog/forest-under-snow.webp" alt="Snow-covered fir trees on a mountainside overlooking the water." title="Forest. I could have told you that much before I opened my notes." caption="Forest. I could have told you that much before I opened my notes. – Photo by Pierre-Henry" >}}

## Let me borrow your laptop for a minute

I like Raindrop.io for saving websites. I find it quite easy to find things in there again. I also like the way I can link one note to another in Obsidian, although, my goodness, you can spend quite a bit of time getting familiar with it.

If you’re already using something you’re happy with, do me a favour. Leave it open.

Go and find the last technical article you saved. You can use whatever you like to find it. Your browser history, your bookmarks, your notes. Now close the article and imagine I’ve just asked you why you saved it.

What would you show me?

If you sent me a link to the MongoDB documentation, I’d still be quite interested to know what on earth it had to do with my gym appearing twice. If you showed me the two results pages, I’d understand straight away why you’d been looking at the documentation.

Here’s the little example I’d keep. Give the gyms the IDs 1, 2, 3 and 4. Sort by name, then by ID.

1. Ask for two gyms. I get Atlas (1) and Bay (2).
2. While I’m looking at those, you add a gym called Arc.
3. Now the list reads Arc (5), Atlas (1), Bay (2), Bay (3), City (4). I skip the first two results to get to the second page. Which gyms do I get?

Both Bays! And I’ve already seen number 2. I’ve got two different gyms with the same name and I’m also showing you the very same gym twice. Try explaining that to somebody over the phone without mentioning the IDs!

I’d have been quite happy to call my note *My search returns Bay twice*. Fair enough, it should. There are two gyms called Bay. I’d make a little correction. **Why do I see gym number 2 again after adding Arc?** Now [the four records and the query](/blog/mongodb-pagination-jump-to-page-five/) mean something to me.

There you go. That’s something I’d quite happily keep in my notes. A link to the original explanation, the little example, and the question I got stuck on.

## I have to explain it to you now

I love learning. And one of the reasons I love teaching software development is that at some stage I have to sit down and explain to you what I’ve just learnt.

It’s very easy for me to read somebody else’s code, go through the explanation, nod my head and think, yes, of course, that makes perfect sense.

Great. Close the tab.

Which record was it again?

All of a sudden, I’d quite like to have another look at the code, if you don’t mind.

That’s usually where the interesting bit starts for me. I know precisely what I’d like to go back and check. And once I’ve checked it, I can put it in my own words and give you an example you can play around with yourself.

You could try that with one of your notes today. Imagine a colleague has asked you the very question you had when you saved the page. Type your reply. At which point did you feel like opening the link again?

I’d keep that question as the title of the note.

Incidentally, if you were sitting next to me right now and asked me which application I use to stay focused, I could tell you straight away. It’s Forest. I could even give you the website.

You see, I’ve had to explain to you how I couldn’t find it. And now I know it by heart!

Pick an example from [my JavaScript guide](https://github.com/pH-7/GoodJsCode) and see how far you get explaining it with the page closed. If you get stuck, send me the question you were trying to answer on [DEV](https://dev.to/pierre). I’d love to know which bit I could explain a little better.
