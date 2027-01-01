+++
title = "We Matched Five Minutes Ago. Why Am I Under November?"
slug = "when-did-we-match"
date = "2027-01-01T19:08:50+00:00"
draft = false
description = "One dating app, two likes and two different lists of new matches. Try this little SQL query with both accounts before you ship it."
summary = "You’ve just seen my photograph at the top of your list. I’ve got to scroll all the way back to November to find yours."
tags = ["product engineering", "SQL", "dating apps", "software testing"]
priority = true
priority_topics = ["tech"]
original_title = "How Tinder Rewrote The Rules #substack #shorts"
source_youtube = "https://www.youtube.com/watch?v=cPea8epZdts"
+++

“Pierre-Henry, I’ve just seen you!”

Where?

“On my phone! I liked your photograph and there you were, right at the top of my new matches. Have a look on yours.”

Just a second. What did you say your first name was again?

“Oh, thanks very much! You liked my profile!”

I know I did. I’m trying to find you. When did we match?

“Five minutes ago!”

Ah, there you are! I didn’t think of looking under *November*.

## I quite like the way I explained this to you

I was talking about [what you could do with a dating website once you had a mobile phone in your hand](https://youtube.com/watch?v=cPea8epZdts&t=20s). You could take the search form you’d spent ages developing, make it responsive and put it on a much smaller screen.

Or, as in the example I gave you with Tinder, you could show me somebody nearby and let me swipe.

Have a listen to [the bit where I explain how you get a match](https://youtube.com/watch?v=cPea8epZdts&t=38s). I get to the other person, tell you they do the same thing and, voilà, it’s a match. “As simple as this.”

It took me the best part of four seconds to get the two of us together. I didn’t give you an awful lot of time to think about it, did I? :-)

By the way, when I said the other person did the same thing, did I say *when*?

{{< figure src="/images/blog/waving-back.webp" alt="Pierre-Henry stands on a rock in the water with one hand raised towards the camera." title="Ah, you’ve seen me!" caption="I’ve had my hand up since November. You’ve only just waved back! – Photo from Pierre-Henry’s personal collection" >}}

## I’m on your list. You’re on mine. Lovely!

I’ve spent quite a few years developing dating software. If you asked me to show you how I’d get a list of people who’d liked one another, I’d probably be halfway through writing the query before you’d finished explaining what you wanted to do with the list.

Let me show you what I mean. I’ve made up a little dating site for the occasion. You’re member 12 and I’m member 7. We’ll leave the messaging out of it for a minute. I’d like to find you so I can send you a message myself.

I liked your profile on 14 November. In the meantime, on 28 December, I liked somebody else’s profile. Much to my delight, that person liked mine the following day.

You come along on 2 January and like my profile.

Here’s the whole of my little database. You can try it in SQLite.

```sql
CREATE TEMP TABLE likes (
    who INTEGER,
    whom INTEGER,
    liked_at TEXT NOT NULL,
    PRIMARY KEY (who, whom)
);

INSERT INTO likes VALUES
    (7, 12, '2026-11-14 10:00'),
    (7, 23, '2026-12-28 15:30'),
    (23, 7, '2026-12-29 09:00'),
    (12, 7, '2027-01-02 14:00');
```

Now, if I’ve liked you and you’ve liked me, I’d like to see your photograph at the top of my list of new matches. I’ll settle for your membership number for the time being.

```sql
SELECT mine.whom, mine.liked_at
FROM likes AS mine
JOIN likes AS theirs
  ON theirs.who = mine.whom
 AND theirs.whom = mine.who
WHERE mine.who = 7
ORDER BY mine.liked_at DESC, mine.whom;
```

Would you try it with your account first? Change the 7 in the `WHERE` clause to 12.

Who have you got at the top of your list? Me! And when did we match? At two o’clock this afternoon. Perfect.

Put the 7 back in, will you?

```text
23  2026-12-28 15:30
12  2026-11-14 10:00
```

Hang on a minute. I was going to ask you why on earth you were appearing in November. What’s happened to the 29th of December as well?

## You’ve got a lovely little feature there. Can I keep it?

I can actually think of a good use for the query I’ve just written. Suppose I asked you, “Of all the people I’ve liked who’ve also liked me, whose profile did I like most recently?”

I’d be delighted with your answer. I’d get number 23.

Now, who’s the last person I matched with?

You.

I find it quite amusing that I can sit here and explain [how much simpler the whole thing is for the two people using the application](https://youtube.com/watch?v=cPea8epZdts&t=46s) and then go ahead and write half the query from the point of view of just one of them.

For our little example, each of us can like the other person once. We’ll keep both likes. Which of the two dates would you put on the match?

```sql
SELECT mine.whom,
       max(mine.liked_at, theirs.liked_at) AS matched_at
FROM likes AS mine
JOIN likes AS theirs
  ON theirs.who = mine.whom
 AND theirs.whom = mine.who
WHERE mine.who = 7
ORDER BY matched_at DESC, mine.whom;
```

I’ve used the same date format and the same time zone throughout. With those two dates side by side, SQLite’s `max` gives me the later one.

```text
12  2027-01-02 14:00
23  2026-12-29 09:00
```

Ah, there you are! And I’ve got my 29th of December back as well.

## Would you mind doing me one last favour before you go for your coffee?

Take out that last row, the one where you like me. Run the two queries on my account again.

Number 23 comes up first on both lists. If you’d only asked me for the member number, I could quite happily have shown you a passing test with either query.

Put your like back in. Now swap the dates of our two likes. This time you’ve been waiting since November and I’m the one who’s just come across your profile.

If you’re testing this with two phones, leave them on the table and have a good look at both screens. Run the first query again for each account. On mine, you’ve just popped up at the top. On yours, what date have you got next to my name?

That’s the bit I’d have missed if I’d done the whole demonstration on my own phone. I’d have been ever so pleased with myself. I swiped, you came up straight away and I could send you a message.

You’d still be going through November.

---

If you’ve ever worked on a dating site, [tell me how you tested it](https://youtube.com/watch?v=cPea8epZdts). I’d love to know who had the second phone. And if you’re playing around with [pH7Builder](https://github.com/pH7Software/pH7-Social-Dating-CMS), try leaving a few weeks between two actions in your test data. You can do the whole thing in a couple of minutes.

Oh, and now that I’ve found you, do you fancy going for a coffee? I’m free this afternoon.
