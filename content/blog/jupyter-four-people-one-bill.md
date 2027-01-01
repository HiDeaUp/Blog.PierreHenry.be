+++
title = "There Are Four of Us. How on Earth Did We Get €48 out of a €36 Bill?"
slug = "jupyter-four-people-one-bill"
date = "2027-01-01T13:42:40+00:00"
draft = false
description = "Run three Jupyter cells with me, add your name and see why the bill still passes my check. Download the notebook and compare the two exports."
summary = "I owe you €3. Funnily enough, I was going to show you how to export a Jupyter notebook. Could you have a quick look at the bill before I send it around?"
tags = ["Jupyter", "Python", "data science", "testing", "nbconvert"]
priority = true
priority_topics = ["tech"]
original_title = "Stop Showing Boring POCs. Do This Instead as a Data Scientist"
source_youtube = "https://www.youtube.com/watch?v=GMt86uG5Yoc"
+++

Ah, there you are! I was just about to send you an email asking you for €12.

“It’s only €9, Pierre-Henry.”

Are you sure? I’ve just checked it.

Actually, do you know what? I’ve even written a little bit of Python to check it for me. Hang on, I’ll send you the report.

```text
The bill adds up.
4 of us at €12 each.
```

Well, I’m glad you took the trouble to read the second line.

## I’d quite like you to come along on Friday

[A minute and a half into my recording](https://youtube.com/watch?v=GMt86uG5Yoc&t=99s), I’m trying to think of an occasion when you’d want to show your colleagues a little proof of concept. For some reason, I come up with Friday evening drinks. So, let’s go for a drink, shall we?

I was telling you how handy I find Jupyter. I can explain a little bit of my code, execute it in front of you and you can see straight away what it does. I used R Markdown quite a bit for my assignments during my master’s as well. I particularly liked being able to give somebody a PDF afterwards.

Say I send you the PDF and you tell me I’ve forgotten to put your name on the list. I go back into Jupyter to add you. Would you believe I was actually better off financially once I’d included you?

{{< figure src="/images/blog/walk-before-friday-drinks.webp" alt="Water tumbling between the rocks on a wooded walk." title="Any chance of a little walk beforehand?" caption="I’d be quite happy to meet you here and go for a drink afterwards. – Photo by Pierre-Henry" >}}

## I’d already worked it out before you arrived

Say Aoife, Joe and I have been out for a walk. We stop for a drink afterwards. I’ve paid the €36 bill and we’ve agreed to divide it equally. To make my life easy, I’ve chosen an amount that divides nicely by both three and four.

Here’s my first cell.

```python
bill = 36
people = ["Aoife", "Joe", "Pierre-Henry"]
```

I’ll work out how much each of us owes in the second one. And just in case I’ve lost a euro somewhere with my integer division, I’ll multiply it back out again.

```python
share = bill // len(people)
assert share * len(people) == bill
print("The bill adds up.")
```

The third one is for the person who’ll be reimbursing me.

```python
print(f"{len(people)} of us at €{share} each.")
```

Three of us at €12 each. Lovely!

Oh, sorry, I completely forgot about you. You were there as well. Give me two seconds, I’ll add you.

Go back up to the first cell, add `"You"` to the list and run that cell. Now go straight down to the last one and run it.

There you are. I’ve included you. And I’m still asking you for €12.

## When did I check the bill?

I’ve left [my little notebook](/examples/friday.ipynb) exactly as it was at this stage. Save a copy as `friday.ipynb` and have a look at the three numbers in the margin before you run anything.

| Cell | When I ran it last |
| --- | ---: |
| Who was there? | 4 |
| How much do we owe? Does it add up? | 2 |
| How much should I ask you for? | 5 |

That little **2** is annoying me. I did check the bill. I checked it when there were three of us.

The last cell asked Python how many people were on the list. Four. It then asked for the value of `share`. Twelve. I’d have loved Python to say, “Pierre-Henry, I calculated that for you before you invited the other chap along.”

Incidentally, I exported the saved notebook to HTML with the code hidden. This is what I used from the directory containing the file, with Jupyter and nbconvert installed.

```bash
jupyter nbconvert --to html --no-input friday.ipynb
```

Open `friday.html`. You’ll find the two lines I showed you at the beginning. I’ve even managed to get rid of the three little numbers that would have helped you explain to me where I’d gone wrong.

## You can have your €3 back

I ran this on my copy with a Python 3 kernel installed.

```bash
jupyter nbconvert --to notebook --execute friday.ipynb --output fresh.ipynb
jupyter nbconvert --to html --no-input fresh.ipynb
```

Open `fresh.html` beside the first one.

```text
The bill adds up.
4 of us at €9 each.
```

I compared the Python in both notebooks. Exactly the same. And do you know what I find quite amusing? Had you asked me to show you the line where I’d made the mistake, I’d have had an awful job pointing it out to you. Every single line runs perfectly well if you read the file from top to bottom.

Say you’re showing me a model you’ve built to predict delivery times. Halfway through, I ask you to include the deliveries to my little village. You change the filter, show me my address in the table and run the cell that plots the delivery times. The graph looks exactly the same.

You could spend ages explaining to me how few deliveries you’ve had in my area and how little influence they’d have on the average. I’d have a much easier question for you.

**Can you find my order number in the data you’ve just plotted?**

I know you’ve got me in the first cell. That’s where I put you as well.

## What I’d change before Friday

I’d put the check in the very cell I’m going to run in front of you, just before printing the amount.

```python
assert share * len(people) == bill
print(f"{len(people)} of us at €{share} each.")
```

I tried the assertion with the old €12 still in memory and your name on the list. Lovely big `AssertionError`. I’d much prefer you to see that on my screen on Friday than have to get in touch with me on Monday to ask for your money back.

Mind you, if I forget to run that last cell altogether, you can still be looking at yesterday’s result. That’s why I’d send you the export I generated from the fresh run.

---

I’ve a little favour to ask you before you go. Open [the notebook](/examples/friday.ipynb), run it from the beginning and take Joe off the list. He’s just reminded me he paid for his own drink separately. Leave the €36 as it is and run only the first and last cells again.

How much am I collecting now? And what do you think I’ll collect if I run the middle cell as well? Let me know [under the video](https://youtube.com/watch?v=GMt86uG5Yoc). And if you’re Joe, I’d particularly like to hear from you.
