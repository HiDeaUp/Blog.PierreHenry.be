+++
title = "My RSS Script Found One New Article. It Picked the Wrong One."
slug = "rss-two-articles-one-title"
date = "2027-01-01T17:57:29+00:00"
draft = false
description = "Try a small Python test on two days of RSS. A typo gets fixed, a new article gets missed and the number of results is exactly right."
summary = "You subscribed on Friday. I corrected a spelling mistake on Saturday. Which of my two PHP articles would you like me to send you?"
tags = ["RSS", "Python", "software testing", "automation", "NetNewsWire"]
priority = true
priority_topics = ["tech"]
original_title = "How to Become a Better AI Mindset and Redefine Your Own Limits as a Developer"
source_youtube = "https://www.youtube.com/watch?v=J6gYBiDdhAc"
+++

You’ve just subscribed to my blog.

“Pierre, I’ve got ten minutes. Have you written anything interesting lately?”

Now it’s my turn. I’ve just subscribed to yours. By the way, if you tell me you haven’t written anything for the last two years, that’s fine. I’ve only just come across your blog.

What would you like me to read?

While you’re thinking about it, shall I show you what my blog has just sent you?

Fifty articles.

My goodness, Pierre! I said ten minutes. :-)

## I quite like receiving your news

I was making [a video for software engineers](https://youtube.com/watch?v=J6gYBiDdhAc&t=453s) and I got sidetracked a little bit. I was trying to work out how I could spend ten minutes learning something from a few people whose work I find super interesting.

I even went as far as suggesting you could have [an account just to follow five or six people](https://youtube.com/watch?v=J6gYBiDdhAc&t=476s). Then, being a software engineer, I was already explaining how you could [put the summary in a little Markdown file](https://youtube.com/watch?v=J6gYBiDdhAc&t=488s) automatically.

A few seconds later, I remembered to tell you what I use myself. [NetNewsWire](https://youtube.com/watch?v=J6gYBiDdhAc&t=505s), an RSS reader. I still enjoy reading blogs. If you have an RSS feed, I can subscribe to it and you can go away for six months. The day you decide to write another article, I can hear from you again.

Incidentally, if you do go away for six months, please don’t feel obliged to write six months’ worth of articles the evening you get back.

I thought I’d have a bit of fun with the Markdown file I mentioned in the recording. You’re very welcome to use [my own RSS feed](/index.xml) for the exercise.

The feed on this blog contains the fifty most recent entries. If you open the XML file, you can have a look at the titles. Go on, I’ll wait for you.

How many of those articles have I written since you started reading this one?

I’d be very surprised if I’d managed to finish even one. And yet, if you run my little program for the very first time and ask it what I’ve published since you last ran it, I’m going to send you the whole lot. I’ve compared my fifty articles with an empty list.

I’ve forgotten to ask you something.

**Have we met before?**

## You’ve picked a particularly bad day to subscribe

Imagine it’s Friday. For the sake of the exercise, I’ve only got two articles in my feed. Here are the titles you receive when you subscribe.

- My first PHP exercize
- Two coffees in React

You say to me, “Pierre, I’ll have a look at the PHP one now. Would you mind letting me know when you write another one?”

Lovely. I can do that.

On Saturday morning, I spot a spelling mistake in the title of the PHP article. I correct it. Then I sit down to write the second exercise. Guess where I copy and paste the title from? Friday’s file, which I’ve still got open in another tab. Spelling mistake and all.

What do you get on Saturday?

Try this with a pen and a bit of paper. Write down Friday’s two titles. On another piece of paper, copy the first title, complete with my spelling mistake. Underneath, write the corrected title, followed by the one about the two coffees.

Now hand me the two pieces of paper. I’ll send you anything on the second one that I can’t find on the first one.

I’ll send you the correction. And the article I’ve spent half the evening writing especially for you? Well, you’ve already read it, haven’t you?

I quite like this little bug. Ask me how many new articles I found and I’ll proudly tell you one. Precisely the answer you were expecting!

{{< figure src="/images/blog/which-iceberg.webp" alt="White and blue ice floating on the water in front of dark mountains and a glacier." title="Which one do you mean?" caption="If I send you two photos, both called ‘The iceberg’, how are you going to tell me which one you’ve already seen? – Photo by Pierre-Henry" >}}

## Give me back my spelling mistake

I’ve kept only the fields I’m interested in from each RSS item. Look at the `guid` beside each title. Number 17 keeps its number when I correct the spelling. Save the following in `coffee.py` and run `python3 coffee.py`. Python comes with everything you need for this exercise.

~~~python
from xml.etree import ElementTree as ET

friday = """
<rss version="2.0"><channel>
  <item><guid isPermaLink="false">17</guid>
    <title>My first PHP exercize</title></item>
  <item><guid isPermaLink="false">18</guid>
    <title>Two coffees in React</title></item>
</channel></rss>
"""

saturday = """
<rss version="2.0"><channel>
  <item><guid isPermaLink="false">19</guid>
    <title>My first PHP exercize</title></item>
  <item><guid isPermaLink="false">17</guid>
    <title>My first PHP exercise</title></item>
  <item><guid isPermaLink="false">18</guid>
    <title>Two coffees in React</title></item>
</channel></rss>
"""

def articles(xml):
    for item in ET.fromstring(xml).findall("./channel/item"):
        yield item.findtext("guid"), item.findtext("title")

old_titles = {title for _, title in articles(friday)}
seen = {key for key, _ in articles(friday)}

by_title = [key for key, title in articles(saturday)
            if title not in old_titles]
new_ids = [key for key, _ in articles(saturday) if key not in seen]

print("By title:", by_title)
print("By ID:", new_ids)
assert new_ids == ["19"]
~~~

I get this:

~~~text
By title: ['17']
By ID: ['19']
~~~

Do you know what would have annoyed me if I’d written a unit test for this? I could have checked the number of articles, corrected my little program and had exactly the same result. One before, one afterwards.

Try replacing `new_ids` with `by_title` in the last line. Python will be kind enough to complain. You can even leave my spelling mistake in the test. It’s doing an excellent job.

I made up 17, 18 and 19 for the exercise. Have a look at the `guid` in my feed. It’s the identifier I’m using to recognise an article. You’ll see a URL there. On this blog I can correct the headline and leave the slug alone. If I change the address Hugo uses as the ID as well, my little program will introduce you to number 17 all over again.

And if you’re going to follow six of us, please keep my 17 separate from the other five people’s 17s. I’d use the pair `(feed_url, guid)` in this little exercise, with a fixed subscription address for each blog. I’m assuming each publisher supplies a stable ID. Have a look at a few entries before you make the same assumption with somebody else’s feed.

## Hang on. I haven’t read number 18

Do you remember the two coffees?

I’ve just put both articles in `seen`. You only told me you were going to have a look at the PHP one. I haven’t the foggiest idea whether you’ve even opened the other one.

Imagine you’re sitting beside me. You’ve got the JavaScript article open. You’re halfway through reading it and I come along and tell you you’ve finished it. You’d have every reason to ask me to go and get you a third coffee and leave you alone.

I’d call that set `already_in_the_feed_on_friday`. A bit long? Well, I managed to get the wrong end of the stick with four letters.

For your ten-minute break, I’d let you pick one article on Friday. I’d put its title and link in your Markdown file. On Saturday, I’d add number 19. You can still go back and pick number 18 whenever you fancy it.

There’s a small detail I’d be very curious to see you try. Get your scheduled job to run a second time on Saturday with exactly the same feed.

If you’re comparing Saturday with Friday again, I’m going to send you number 19 twice. And if you start with an empty set every time the job runs, I’m afraid we’re back to the fifty articles.

For a little project of my own, I’d save each article in a local database with a unique key for the subscription and the article ID. I can update the title of number 17 on the same row. I can keep the date you chose it on that row as well. Then I can generate the Markdown file again from the rows you’ve chosen and the new arrivals. If I’ve already included number 19, I still have just the one row for it.

And do you know which bit I’d have a good look at before scheduling the job once a week? The bottom of the XML file. If I’ve published fifty-one articles in the meantime, you could be missing one. You’ll have to come looking for it in [my archives](/blog/). You’re welcome to ring me if I ever manage to write fifty-one decent articles in a week.

## I still owe you an answer

You’ve got ten minutes. Which one would I give you?

[The two coffees](/blog/react-foreach-two-coffees/). There’s a little JavaScript question in there. Try answering it before you scroll down. I was having a great time explaining how easily you can make a silly mistake in an interview and then I went off to make myself a coffee. You’ll see how well I got on with that.

If you happen to have written a much better explanation of the same thing three years ago, would you mind sending it to me?

I could subscribe to your blog this evening, run my lovely little program every ten minutes for the next six months and never find out you’d written it.

---

Leave me [a comment with the link to the one article you’d like me to read](https://youtube.com/watch?v=J6gYBiDdhAc). If you’d like to see what I’m working on, here are [my open-source projects](https://github.com/pH-7). You can always tell me which bit of my own code I ought to read again. I’ll allow a little bit longer for that one. :-)
