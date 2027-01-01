+++
title = "I Removed the Landscape Check. Why Did My Coding Agent’s Test Still Pass?"
slug = "portrait-test-wrong-reason"
date = "2027-01-01T18:46:44+00:00"
draft = false
description = "One portrait photo breaks two rules. Run a tiny Node.js test, remove the landscape check and see why the test stays green."
summary = "I’ve given you a portrait photograph. You’ve refused it. Would you mind showing me which line of code said no?"
tags = ["AI coding agents", "JavaScript", "software testing", "code review", "mutation testing"]
priority = true
priority_topics = ["tech"]
original_title = "Software Engineers: You Can Be BETTER Than You Think"
source_youtube = "https://www.youtube.com/watch?v=U9pGZNXwE8M"
+++

Would you mind taking out the second check you’ve just written for me?

Go on, I’ll wait for you.

Ah, super! Your test is still passing. Any chance you could lend me three pixels? I’d like to put up the very picture I asked you to refuse.

In [a video I made for software engineers](https://youtube.com/watch?v=U9pGZNXwE8M&t=12s), I’m talking about how I like to work with coding agents. You give the agent something to achieve, you have your [checks and tests](https://youtube.com/watch?v=U9pGZNXwE8M&t=44s), you review the changes. If I have to [go back in and make a correction myself](https://youtube.com/watch?v=U9pGZNXwE8M&t=129s), I’m always wondering what I could have put in the instructions to save myself having to do the same thing all over again tomorrow.

I’ve put together an example for you. I’ll let you be my coding agent for a couple of minutes. Would you mind writing me a test? I’ll supply the photograph.

{{< figure src="/images/blog/stone-wall-opening.webp" link="/images/blog/stone-wall-opening.webp" alt="A narrow opening at the top of a sunlit stone wall with white clouds drifting across a deep blue sky." title="Would you accept my photograph?" caption="It’s the little opening in the wall I wanted you to see. Would you have a look at the width of the picture as well, please? – Photo by Pierre-Henry" >}}

I cropped the bottom off my photograph. For our little exercise, I’ve made you [a small WebP copy](/images/blog/three-pixels-short.webp). Save that one and have a look at its dimensions. You should get **247 pixels across and 266 from top to bottom**. If you click on the photograph above, you’ll get the larger version.

## Which line said no?

Let’s say you’re adding a little facility to my blog. I can already use that photo inside an article. I’d love to be able to pick a picture for a banner above all my articles as well.

For our little exercise, I’m going to be very fussy about those banners. I want the picture to be **at least 250 pixels wide**. And I’d like it to be **wider than it is high**.

I’m particularly interested in the second requirement. Could you please make sure a portrait photograph can’t go through?

Here’s my example. Save it as `cover.cjs` and run `node cover.cjs`.

```js
const assert = require('node:assert/strict')

function canUseCover(width, height) {
  if (width < 250) return false
  if (width <= height) return false
  return true
}

const myPhoto = [247, 266]
assert.equal(canUseCover(...myPhoto), false)
console.log('Portrait refused. Lovely!')
```

Put your finger on the line that checks whether the photograph is wider than it is high.

Now go back to the top of the function and follow me through it. Did you get as far as your finger?

I didn’t.

I got to 247. I was three pixels short and you sent me home.

## Could you lend me three pixels?

Take out the line you’ve got your finger on. Keep the test, run it again and have a look at what I’ve printed out for you.

*Portrait refused. Lovely!*

I could put that in my pull request. I gave you a portrait photograph. You turned it down. Every single word of it is correct.

I was going to pop back into my Photos library and find you a larger portrait. Hang on a second. I’ve already got a perfectly good one here.

Leave the line out for the time being. Put the following at the bottom of the file.

```js
assert.equal(canUseCover(250, 266), false)
```

Ah, there you are! Node’s telling me `true !== false`.

I’ve left the height alone. I’ve made a little pretend copy of my photo three pixels wider. It’s still a portrait and you’ve just accepted it.

At this stage I’d be delighted to have a test failing on my machine. Leave it like that for a second.

## Any chance of accepting a photograph?

I’d like to submit a little pull request of my own. Would you try replacing the entire body of the function with this?

```js
return false
```

Both tests pass. I’ve even managed to get rid of your first check as well.

Would you mind letting me put at least *one* photograph on my home page?

You can put your original function back now, please!

Replace everything from `const myPhoto` down to the end of the file with these four lines.

```js
assert.equal(canUseCover(250, 249), true)
assert.equal(canUseCover(249, 248), false)
assert.equal(canUseCover(250, 250), false)
assert.equal(canUseCover(250, 266), false)
```

Try changing `width < 250` to `width <= 250`. The first test complains. Put the line back. Take it out altogether and it’s the second one that’s annoyed with you. The photo is already wider than it is high and it’s just one pixel too narrow.

Put the width check back and change `width <= height` to `width < height`. Which one complains this time?

The square one. If you fancy having a discussion with me about accepting a square, I’d be delighted to have it now. I asked you for a picture that’s wider than it is high. You’ve got the two numbers in front of you.

Incidentally, if you’d given me the square on its own, I could have made another little mistake. Try replacing `width <= height` with `width === height`. The square is refused. The fourth test, the one you lent me the three pixels for, catches me accepting a portrait.

Put the original function back, please. There’s a name for what you’ve just done. You’ve tried a bit of *mutation testing*. You deliberately changed the code to see which of your tests noticed.

## Shall I ask my agent to write another thousand tests?

I could quite easily give you a thousand photographs that will pass my original test. Take a portrait, make sure it’s less than 250 pixels wide and repeat the exercise as often as you fancy.

You could show me a thousand green ticks and I could still take out your second check. I’d be much more interested in seeing what your agent does the next time. Here’s what I’d put in the project’s `AGENTS.md`.

*When you add a reason to refuse a cover, give me a photograph that meets all the other requirements. Show me that it gets through when you take that one check out.*

I’d ask the agent to try that in a local copy, put the check back and run the suite again. There’s a bit in [the recording where I talk about reviewing a pull request](https://youtube.com/watch?v=U9pGZNXwE8M&t=85s). Two lines in the description would be super handy.

*I took out the landscape check. The test with 250 by 266 failed. I put it back and the four tests passed.*

If you send me that, I can reproduce the whole thing before I’ve finished reading the pull request.

## Before you go, can I have my photo back?

You’ve told me my picture is too narrow. I go back to my library, find a much larger version of the very same portrait and upload it to your application again.

Back it comes. Wrong way round for the banner.

Hang on a second. You’ve had the photograph in front of you since the beginning of the article. Why on earth did I have to upload it twice to find out you wanted a landscape picture as well?

And here I am having a go at you. Look at what I asked you to return. True or false! :-)

I’ll keep my 247 by 266 after all. If we decide to tell the person who uploads a photo everything they need to change in one go, that’s the very first picture I’d test.

Fancy having a go? What would you return to me instead of `false`?

---

If you’ve ever had a test pass for a completely different reason, [tell me which line you took out](https://youtube.com/watch?v=U9pGZNXwE8M). You’re very welcome to try the same exercise on [my open-source projects](https://github.com/pH-7). I’d be delighted if you’d put the line back before sending me your pull request. :-)
