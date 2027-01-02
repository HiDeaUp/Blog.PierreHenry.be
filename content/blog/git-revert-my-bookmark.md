+++
title = "I’ve Reverted My Code. Could I Have Page 37 Back, Please?"
slug = "git-revert-my-bookmark"
date = "2027-01-01T16:48:49+00:00"
draft = false
description = "A little JavaScript experiment with an e-book reader. What happens to my bookmark when you roll back the feature that moved it?"
summary = "You can throw away the code AI wrote for you over the weekend. I’d be delighted if you could fish my bus ticket out of the bin first."
tags = ["software engineering", "prototyping", "JavaScript", "AI coding agents", "user experience"]
priority = true
priority_topics = ["tech"]
original_title = "The Biggest Opportunity AI Has Created"
source_youtube = "https://www.youtube.com/watch?v=YCyQcpw8csU"
+++

Have a look at what’s written next to my thumb.

Ten minutes a day.

Very good. What do I do with the book when my ten minutes are up?

{{< figure maxWidth=440 src="/images/blog/my-place-in-step-up.webp?v=2" link="/images/blog/my-place-in-step-up.webp?v=2" alt="My thumb on the cover of Step Up by Phanella Mayall Fine and Alice Olins." title="Ten minutes a day." caption="I’ve got the book. Has anybody got an old bus ticket? – Photo by Pierre-Henry" >}}

I know, I could turn down the corner of the page. I can almost see some of you cringing as you’re reading this. :-)

Let’s make up a couple of page numbers. I’ve just finished page 36. I put my bus ticket in between pages 36 and 37, close the book and go to sleep.

Two minutes later, I’m wide awake. I want to check something somebody told me about the last chapter. I find it on page 116, close the book and go back to sleep.

Did you see me move my bus ticket?

## I’d have been quite proud to show you this on Monday morning

Let’s say you and I are developing an e-book reader. I’ve got a digital copy of the book on my phone.

I’ve had a brilliant idea. Every time you turn a page, I’ll save the page number for you. You can close the application whenever you like. You won’t even have to think about putting a bookmark in.

I can already see myself doing the demo. I go to page 37. I close the application. I switch off my phone altogether, just in case you think I’m cheating. I switch it back on, open the application and there you go, page 37!

“Can I borrow your phone for two seconds?”

You go to page 116 to show me a paragraph you’d like me to read.

Ah, yes. Very interesting indeed. Would you mind finding me the page I was on before I lent you my phone?

## How much of my weekend have I spent on this?

In my recording I’m trying to explain how personal our little problems can be. I end up talking about [a table and a watch](https://youtube.com/watch?v=YCyQcpw8csU&t=51s). Now, if you’d like the table a couple of inches lower, I’m going to be a bit reluctant to saw the four legs off to see if you like it.

I was quite happy to move your bookmark without asking you, though.

A little further on, [I say we don’t fall in love with our code any more](https://youtube.com/watch?v=YCyQcpw8csU&t=79s).

Well, I’d love to see how I react if you give me [the very same answer on two different Mondays](https://youtube.com/watch?v=YCyQcpw8csU&t=90s).

On the first one, I’ve spent two or three weeks on my proof of concept. I’ve been programming over the weekend as well. You tell me you’d much rather keep your old bus ticket.

I’ll probably spend the next half an hour explaining to you how much more convenient my automatic bookmark is. Have you tried switching off your phone? Let me show you again.

On the second Monday, I’ve asked an AI coding agent to do it for me while I’m having my coffee. I’m quite happy to delete the whole thing.

Now, would you do me a favour? **Open your book again.**

## Well, where’s my ticket?

I’ve put the whole weekend into a few lines of JavaScript. You can run them with Node.js. I’ve given each of us a copy of the same book.

```javascript
const mine = { bookmark: 37 };
const yours = { bookmark: 82 };

function openPage(book, page) {
  book.bookmark = page;
}

openPage(mine, 116);
openPage(yours, 116);

const saved = JSON.stringify([mine, yours]);
console.log(saved);
```

```text
[{"bookmark":116},{"bookmark":116}]
```

Keep that last line. It’s all I’ve saved for the two of us. You can delete the entire JavaScript example now.

I’ll give you as much time as you like to write me a little function which takes that line as its only argument and puts the two bookmarks back. You’re welcome to use AI. I’ll even let you have a look at the source code for the function I’ve just deleted.

Oh, and I’ll be very kind to you. I’ll tell you which of the two books is mine.

How on earth are you going to get 82?

I’ve just told you the answer, of course. Try changing 82 to 53 and run it again. Has a single character changed in the line I gave you?

This is where I’d be very interested to know **who got to try my little proof of concept over the weekend**.

If it was just you and me playing with two made-up page numbers, lovely. We can have a good laugh about it. If I connected it to the service you use to read your books, I’d be looking for a copy of your bookmarks from Friday evening. And I’d be asking you if you’d done any reading on Saturday.

A `git revert` on Monday morning can undo my change to the function. Your bookmarks live outside my Git repository.

## I’d like to show you something I’ve removed

I mention [the libraries AI sometimes installs for me](https://youtube.com/watch?v=YCyQcpw8csU&t=113s). I can spend quite a bit of time going through the dependencies, looking at the architecture and asking myself how I could simplify all this.

Here, the first thing I’d remove is the line I’ve written myself. The one with the equal sign inside `openPage`.

For the demo I’d take a copy of my book with its bookmark on page 37. I’d keep the number of the page currently on the screen in a separate variable. You open page 116. I can play around with that variable in memory as much as I like. I’d leave the original bookmark alone while we’re trying this out.

Then I’d put two little links next to the title of the book.

- Carry on reading on page 37
- Have another look at page 116

I’d be very curious to see which one you touch. Particularly if, just before handing you the phone, I ask you what you thought of the last chapter.

Now, would you mind giving me my phone back? I’ve only got nine minutes left.

Oh, dear. The application’s crashed. There goes my variable. I haven’t the foggiest idea which page you were showing me.

I open the book again.

Page 37.

You know what? I think I’ll do Monday’s demo the other way round. You can have the phone first.

---

Towards [the end of my recording](https://youtube.com/watch?v=YCyQcpw8csU&t=221s), I’m talking about the people who’ll actually use what we build. If you fancy going through [my open-source projects](https://github.com/pH-7), pick a line that saves something for you. If I put back yesterday’s version of the application, what would you miss? Leave me the line and your answer [under the video](https://youtube.com/watch?v=YCyQcpw8csU).
