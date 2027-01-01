+++
title = "My Code Found the Pizza at 7:24. Why Did I Send You to 7:15?"
slug = "friday-hack-day-pizza"
date = "2027-01-01T22:07:05+00:00"
draft = false
description = "Try three lines of my Friday hack day captions in Python. Find the word pizza, then see how far back you have to go to hear where we ordered lunch."
summary = "I wanted to send you the bit where I tell you where we got our pizzas. My little Python script takes you straight to the bit where I tell you how unhealthy they were."
tags = ["Python", "software engineering", "hack days", "usability testing"]
priority = true
priority_topics = ["tech"]
original_title = "How Top Engineers Prioritise Time and Grow Faster With One Simple Routine"
source_youtube = "https://www.youtube.com/watch?v=l6x9QvK_ndU"
+++

“At what time did you start coding on the Friday morning, Pierre-Henry?”

[Six or seven o’clock](https://youtube.com/watch?v=l6x9QvK_ndU&t=421s) in the morning, sometimes.

“And at what time did you start thinking about what you were going to develop?”

Ah, that’s a completely different kettle of fish! I’d had the project in mind for days. I was that keen to get started.

At [one of the companies I worked for](https://youtube.com/watch?v=l6x9QvK_ndU&t=401s), we used to have a hack day on a Friday. We’d have our Domino’s pizzas for lunch and then carry on with our respective projects.

At [four or half past four](https://youtube.com/watch?v=l6x9QvK_ndU&t=450s), we’d all gather round a big screen. Our colleagues from the other teams would join us, including the CEO. We’d show them what we’d built, why we’d built it, what we’d tried and where we’d got stuck.

I’d love to borrow you for my demo. Let’s pretend it’s Friday afternoon and you’ve just walked in.

Do you fancy a slice of pizza?

## Would you mind telling me where we got it from?

I’ve made [a video on how I go about learning something new as a software engineer](https://youtube.com/watch?v=l6x9QvK_ndU&t=20s). Somewhere in there I tell you what we had for lunch. Now, I’d quite like to send you that particular bit of the recording.

I have a slight problem looking for something in one of my own videos. I sit there listening to what I was telling you. Before I know it, I’ve watched the whole blooming thing again. :-)

The English captions have starting times. I’ll look for the word *pizza* and give you a link.

[Here you are.](https://youtube.com/watch?v=l6x9QvK_ndU&t=444s)

“Well, you’re telling me how unhealthy it is to have soda and pizza.”

Oh dear. I was going to leave that bit out.

Would you [go back nine seconds](https://youtube.com/watch?v=l6x9QvK_ndU&t=435s) for me? Where did we get the pizzas from?

“Ah, Domino’s!”

I’d have sent you the second link if I’d done it manually. I’ve gone to all the trouble of writing a little programme to give you the first one.

{{< figure src="/images/blog/what-i-needed-on-friday.webp" alt="Close-up of a page in a book, with the words Build What You Need beside the binding." title="Build what you need" caption="Four words I photographed in a book. You’ll have to tell me at half past four whether I’ve done it. – Photo from Pierre-Henry’s personal collection" >}}

## Would you read me the last word, please?

Here are three lines from the English transcript. For this exercise I’ve split the line at 7:15 in two, starting the second part at 7:18. I’ve left out the line at 7:21 and stopped at the full stop after *pizza*. Pop the following into `lunch.py` and run it with Python 3.

```python
import re

captions = [
    (435, "same. And we we had some Domino's pizzas"),
    (438, "um during lunch and then after we were"),
    (444, "healthy food. It's like soda and pizza."),
]

def find(word):
    return [
        start for start, line in captions
        if word.casefold() in line.casefold().split()
    ]

print(find("pizza"))
```

I get an empty list, `[]`.

“Hang on, Pierre-Henry. Didn’t you get 7:24?”

I did. This was my first attempt. Would you mind reading me the last word of the last line, including the last character?

`pizza.`

Ah yes, my full stop! I’ve split the sentence up at the spaces. The full stop has come along with my lunch. Replace the line beginning with `if` in the little function with this one, keeping the indentation.

```python
        if word.casefold() in re.findall(r"\w+", line.casefold())
```

Run the file again. There you are. `[444]`. Seven minutes and twenty-four seconds.

Now look at the first line. I’ve ordered more than one pizza!

If I’d used `"pizza" in line.lower()`, I’d have found both in my three lines. Try it with `"day" in "friday"`. Would you like me to find *day* in *Friday* as well?

Mind you, if you were standing beside me in front of that big screen, there’s a much easier way to embarrass me.

## “Why don’t you look for lunch?”

What a good idea! Replace `print(find("pizza"))` with `print(find("lunch"))`.

You get `[438]`. Would you mind clicking on [the link I’ve just found for you](https://youtube.com/watch?v=l6x9QvK_ndU&t=438s) and telling me where the pizzas came from?

You’ve come in on “um during lunch”. By the time you’ve joined us, I’ve already told you.

It’s quite amusing. If you ask me where we got the pizzas, the last word I’m likely to suggest you type into the search box is *Domino’s*. If you knew that, you wouldn’t have bothered asking me the question in the first place.

I’d like to try something with you. Let me hear the previous caption as well. Add this at the bottom of your file and run it again.

```python
def listen_from(word):
    hits = set(find(word))
    for i, (start, _) in enumerate(captions):
        if start in hits:
            return captions[max(0, i - 1)][0]

assert listen_from("lunch") == 435
assert listen_from("domino") == 435
assert listen_from("lasagne") is None
```

Why on earth have I put a test in there for `domino` when I’ve just told you you wouldn’t be looking for it?

Try changing `max(0, i - 1)` to `i - 1`. When you go back one caption from the very first one, you end up at the **last** one in my little list. There you go. We’re back to my nutritional advice. :-)

Put the `max` back in. Try `print(listen_from("pizza"))`. You get 438. I’ve just taken you to the very place you were complaining about a minute ago!

## I owe you a line of my recording

Put the line I left out back into `captions`, just before the entry starting with 444.

```python
    (441, "continuing the hack day. You know, usually hack day, I know it's not really"),
```

Run `print(listen_from("pizza"))` again. You’ll get 441. [Have a listen at 7:21.](https://youtube.com/watch?v=l6x9QvK_ndU&t=441s)

Would you [open the transcript at 7:15](https://youtube.com/watch?v=l6x9QvK_ndU&t=435s) for me? YouTube has put my “um during lunch” on the very same line as Domino’s. In the transcript I’m looking at, asking for *lunch* takes me straight to 435.

Go on, try the actual line breaks. Replace the first two entries in `captions` with this single entry.

```python
    (435, "same. And we we had some Domino's pizzas um during lunch and then after we were"),
```

Run `print(listen_from("lunch"))` with the three lines you have left. You get 435 again. That little test for `domino` has come in handy a second time.

If you use my complete transcript, [the preceding line starts at 7:10](https://youtube.com/watch?v=l6x9QvK_ndU&t=430s). I’ve managed to change where you start listening simply by changing where I put the line breaks.

I’d be terribly tempted to put a little button beside the result so you could go back another line. Would you press it? I’d have an awful job keeping my mouth shut while you tried it. I know exactly where I’d start the video. I was there. I’ve even had the pizza.

## Any chance you could stay for my second demo?

[I suggest making a little video of your project](https://youtube.com/watch?v=l6x9QvK_ndU&t=382s). You can keep it private. I’d keep the bit where you’ve just asked me for lunch and you’re still waiting for me to tell you where we got it from.

When I [read a programming book](https://youtube.com/watch?v=l6x9QvK_ndU&t=498s), I like to try out what I’ve just learnt. I can close the book, write my little regular expression, run my tests and be ever so pleased with myself. I’d have been delighted with 444.

You’ve given me enough work for another Friday.

If you fancy [splitting this over four half-hours](https://youtube.com/watch?v=l6x9QvK_ndU&t=201s), use the first one to find the word, the second to get the link working and the third to play with the starting time. Keep the fourth one for somebody else to try it.

Let them have the keyboard. See which word they type.

By the way, I’ve just realised I’ve had you standing in front of a big screen at half past four on a Friday afternoon and I haven’t even kept you a slice.

---

Try this with one of [my programming videos](https://youtube.com/@pH7Programming) and [leave me two times under this one](https://youtube.com/watch?v=l6x9QvK_ndU). When did you find the word, and where would you have liked me to start talking? I’d love to try it on a demo of [one of my open-source projects](https://github.com/pH-7).
