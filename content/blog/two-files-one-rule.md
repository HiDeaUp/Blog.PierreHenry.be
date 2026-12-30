+++
title = "I Wrote a Rule Against Duplication. Twice."
slug = "two-files-one-rule"
date = "2026-12-30T23:46:55+00:00"
draft = false
description = "When I showed you my coding rules, I had trouble explaining why I needed two files. Now I’d use an old pull request to decide what to keep."
summary = "If I change my mind about a code review comment, which file do I edit? I had a bit of trouble answering my own question."
tags = ["AGENTS.md", "code review", "clean code", "software architecture", "AI coding agents"]
priority = true
priority_topics = ["tech"]
original_title = "What Software Engineers Should Focus on in the AI Era"
source_youtube = "https://www.youtube.com/watch?v=MUv9tcrX4HI"
+++

I’m trying to show you how I organise my projects so that a coding agent can find its way around them fairly quickly.

And I can’t find my own project.

I’m going through my files, talking to you, wondering where on earth I’ve put it. But I know myself. Once I start looking for something, I’ve got to find it.

Anyway, I eventually find it. It’s a little guide I started writing years ago on how I like to write clean code. I’ve been putting things in there for about seven years. I was delighted to show it to you.

A few minutes earlier I’d shown you a file with my rules and another one for clean code. And while I’m explaining to you what goes into each of them, I realise I’m having a bit of difficulty explaining the difference between the two.

I’m telling you to avoid repeating yourself in your code. Have a wild guess what I’ve just done with the instructions.

## Which file would you correct?

If you’ve got a project open on your machine, would you do me a favour? Have a look at the last comment you left on a pull request. Pick one where you actually asked for a change.

Where would you go to correct the instruction that led to that piece of code?

I’ll give you one of mine. I’m particular about comments. If I’ve got to read your comment to understand what your function does, the first thing I’m going to ask you is what you’ve called the function.

Years ago, when I was writing that guide, I had the luxury of explaining this to you at length. I could show you a few examples, give you the reasoning behind them and let you make up your own mind. If you disagreed with me, even better. We could have a discussion about it.

Now, imagine I take the whole lot, put it into a file, give it to a coding agent and, somewhere else in the same project, I write down my much shorter version.

Don’t add comments.

Beautiful! I’ve managed to save myself quite a few words. I’ve also managed to say something I don’t agree with.

{{< figure src="/images/blog/two-files-one-rule.webp" alt="A coffee and my laptop with a code editor open beside the window." title="How much of that comment would you keep if you could rename the function?" caption="How much of that comment would you keep if you could rename the function? – Photo from Pierre-Henry’s collection" >}}

## I’d be very happy to have that particular comment

Let’s say I’m reviewing your code. You’ve got a condition which I’ve read three times. I’m still looking at it. You’ve been kind enough to put a comment just above it, explaining in plain English when the condition is true.

Well, would you mind taking those few words you’ve just written for me and using them to name the function? I could then read the same thing wherever you call it. I wouldn’t even have to open the file you’ve just opened for me.

Now, let’s go a little bit further. You explain to me why we have to keep that condition in the first place. You tell me you’ve tried taking it out, what happened when you did and why we still need it for one particular situation.

Ah! Hang on a second. Where have you written that down?

If the only place I can find your explanation is in a conversation you had with your coding assistant on Tuesday afternoon, I’d be delighted if you’d leave me a comment. Especially if I’m the one who’s going to look at that condition on Wednesday morning and say, quite confidently, that we can get rid of it.

Now give those two files to somebody joining the project. One says to avoid unnecessary comments. The other one says to remove the comments. Which one would you like them to follow?

I can give Codex access to more of my documentation. I can give Claude Code the transcript of the meeting where we discussed that particular decision. If I leave both instructions there, I still have to decide which of the two I meant myself!

## Why did I put it there in the first place?

That’s the part of my AGENTS.md file I’m particularly interested in when I open a project. Say you’re going to give me a little tour of your application. You show me how it’s organised, what runs where, how the different bits communicate with one another. Lovely. I can work quite a bit of that out by going through the code.

Then you say something along the lines of, “By the way, we did think of doing it the other way round.”

Oh, did you? Why didn’t you?

You see, I’d happily stay with you for another half an hour to have that discussion. You might have tried exactly what I’m about to suggest. You may even be able to show me the bit of the application that stopped working when you tried it.

And there’s another possibility. You tell me what prevented you from doing it at the time and, halfway through the explanation, you realise we haven’t had that particular restriction for the last six months.

Should I still put it in my instructions?

There’s a little expression I use in my engineering rules which I quite like. I treat the current architecture as a **revisable default**.

The word *default* is quite handy if all I’ve asked you to do is change the wording on a button. I’d be surprised if, by the time I came back with my coffee, I had to review a completely different application.

The word *revisable* is the one I’d like to keep when you show me the third place where we’ve had to work around the very same decision.

## Why did it write the same thing twice?

Suppose you ask your coding agent to make a small change. It comes back with a second way of doing something your application already does. You point it out. It removes the duplication. Excellent.

Now, just before closing the conversation, I’d be curious to ask why it went to the trouble of writing that second implementation. Could it have used the existing one as it was? What would it have had to change to use it?

I’d want to see the actual caller and the bit of code it was going to call. I can then have a look for myself. Sometimes I’ve got a perfectly good function sitting there with a name so specific to the first place I used it that I’d have had a bit of difficulty finding it myself.

Other times, I’ve put a restriction in the very place I’m asking the agent to reuse. I can keep asking it to reuse that code till tomorrow morning. I’m going to have to make a decision about that restriction.

That’s where I find it worthwhile going back to the contract, the data model or the little piece of code the different parts of the application already share. Which one actually prevents me from doing what I’ve just asked for? Can I change it and still look after the people using it today?

I like having that discussion while I can still read the proposed change over my coffee. And if the answer is that I’ve got two genuinely different requirements, fair enough. I’d like to be able to tell you what the difference is. I had a little problem doing precisely that with my two files, remember?

## Would I give it the whole book?

The guide is still there. I love having the examples. I can change my mind about something I wrote seven years ago and go back and see why I was so enthusiastic about it at the time.

For the project I’m working on, I’d keep one place for the rule about comments. On a small project I can put it straight into AGENTS.md. On a bigger one I might already have a rules.md file for coding conventions. I’d tell the agent in AGENTS.md to read that file before reviewing the code. If I change my mind tomorrow, I know which file to edit.

Incidentally, the first thing I’d do to my little guide would be to leave most of it out of the agent’s instructions. I had a lot of fun writing it. I doubt you’d want me to read the whole book to you every time you asked me to review a function.

To see whether the short version works, I’d ask the agent to review a change I’ve already reviewed myself. Show me the comment you’d remove, the name you’d give the function and the explanation you’d be sorry to lose. Then show me the change.

For the second attempt I’d open a fresh conversation with the same original change and the revised rule. I’d leave out my review. I’ve just explained to you in great detail what I meant. It would be quite amusing to congratulate myself on how good my instructions are while the whole explanation is still sitting two messages further up!

By the way, the next time you open a pull request, have a look at your own review comments. Is there one you could copy and paste from the previous review without changing a single word?

I’d start with that one. I’d be especially interested to see how many places you’ve already written it down.

---

Have a look at the section on comments in [my JavaScript guide](https://github.com/pH-7/GoodJsCode). Then pick a function in [one of my open-source projects](https://github.com/pH-7) and tell me what you’d rename. I’m quite happy for you to start with mine!
