+++
title = "I’d Love the Promotion. Would You Mind Changing One Word?"
slug = "promotion-who-reproduced-the-bug"
date = "2027-01-01T18:12:37+00:00"
draft = false
description = "Two engineers, one promotion budget and a ticket with the wrong entrance. How to check who did what before you write a developer’s performance review."
summary = "I fixed the bug and gave the demo. I’m ever so pleased you noticed. Would you mind asking me how I managed to reproduce it?"
tags = ["engineering management", "software engineering", "performance reviews", "debugging", "career development"]
priority = true
priority_topics = ["tech"]
original_title = "Promotion budgets are unfair #substack #shorts"
source_youtube = "https://www.youtube.com/watch?v=AIz_I_1dM7c"
+++

Imagine you’re my engineering manager. You ring me on Monday morning.

“Pierre-Henry, I’ve got some very good news for you. We’re putting you forward for a promotion.”

Ah, super! Thank you very much.

“Particularly after what you did on Friday with those tickets.”

Would you mind showing me what you’ve written about Friday? I’ll make up a little example for you. Here’s the first sentence of my performance review.

*Pierre-Henry identified the problem with the tickets, fixed it and demonstrated the solution to the team on Friday afternoon.*

Do you know which word I’d have a problem with?

## Which entrance?

{{< figure src="/images/blog/three-entrances.webp" alt="Three separate doorways in the stone front of a church. The middle door is ajar." title="I’m standing right in front of the door. Where are you?" caption="I’d be ever so grateful if you could tell me which of the three you’re standing in front of. – Photo by Pierre-Henry" >}}

Have a look at my photo. For the sake of the exercise, let’s say we organise two visits every Saturday. At ten in the morning, the guide meets you at the door on the left. At two in the afternoon, you go to the one on the right.

You booked the morning visit last Saturday and changed it to the afternoon. Here’s the new ticket our application emailed you.

Saturday, 2 p.m. See you at the door on the left.

At five past two, my phone rings.

“Pierre-Henry, I’m here. Where’s everybody?”

I open the application. There’s your name on my list for two o’clock. I can even see which entrance you’re supposed to use. The one on the right.

I send you the ticket again.

“Thanks, I’ve got it. It still says left. Can you see me waving at you?”

Oh, dear.

## Would you mind booking the wrong visit for me?

By the following Friday morning I’ve made I don’t know how many bookings for two o’clock. Every single email has given me the correct entrance. I ask a colleague to have a look. Let’s call her Julie.

I’m about to show her my ticket when she asks me a favour.

“Would you mind booking the ten o’clock one?”

What for? We know the problem is at two.

“Go on. Book it.”

She gets me to change my booking. Now I’ve got the same problem as you.

Julie asks me to book another place for two o’clock, this time directly, and put the two emails beside one another.

Same visit. Same time. Two different doors.

My goodness, I could have spent the entire afternoon making bookings for two o’clock.

And I’d have been super efficient at it as well. :-)

Julie has a look at the function that prepares the email. When I move a booking I pass it the new time and the **original** entrance. When I make a fresh booking I take both from the visit I’ve selected.

She writes a failing test. Move a booking from ten to two and check the entrance on the new ticket. I change one line, run her test and check the two emails again.

Incidentally, do try moving somebody from two o’clock to ten as well. I could get both afternoon tickets right by sending absolutely everybody to the door on the right.

On Friday afternoon, you’re sitting beside me. I share my screen with the team and show you the two emails, both with the correct entrance. You’re delighted with me.

So am I, actually.

## You can leave the last bit in

Could you read me the beginning of that sentence again?

*Pierre-Henry identified…*

Thank you. You can stop there. I’m particularly interested in that second word.

I fixed it all right. I did the demo as well. I’m wondering how on earth I managed to identify the problem when I was still making bookings for two o’clock.

In [one of my recordings](https://youtube.com/watch?v=ePFckqjJIlw&t=633s), I’m talking about the difference between what somebody does and what their manager actually sees them doing. I’m particularly interested in [what happens when the money’s already been allocated](https://youtube.com/watch?v=ePFckqjJIlw&t=664s) by the time we get round to discussing that person.

Suppose you can afford one promotion. We’ve had our little chat on Monday morning. It’s now Monday afternoon and you’re telling Julie you’d like to see a little bit more initiative on her part.

What exactly would you have liked her to do? Come into the office, take the mouse out of my hand and show you her two emails?

Of course I invited you to the demo. You’re the one who rang me on Saturday. I never thought of inviting you to the conversation with Julie that morning.

## Could I borrow your sentence for a minute?

If you’re looking after a team of software engineers, would you try something for me *before* you’ve allocated your promotion budget?

Pick a piece of work you’re particularly happy with. Write down what you’d say about it if you had to put somebody forward for a promotion this afternoon.

Now go and ask that person one more question while you’ve still got time to change your mind.

“Pierre-Henry, how on earth did you manage to reproduce it? I had a go at it myself on Thursday and it worked every time.”

I’ll tell you straight away. “Ah, you’ll have to ask Julie. I was booking the right visit all morning.”

Ask her how she thought of trying it that way. You might discover she’s helped three other developers reproduce their bugs. She might also be fed up with the four of us interrupting her every five minutes.

I’d love to know before writing *always available to help her colleagues* on her review.

You and I might get on super well, by the way. I mention that [in this short extract](https://youtube.com/watch?v=AIz_I_1dM7c). In [the full recording](https://youtube.com/watch?v=ePFckqjJIlw&t=728s), I even wonder whether the company could help with the train fare if coming into the office is a problem.

Mind you, I can think of something we can do this Friday without Julie having to buy a train ticket.

When she sends me the failing test, I can reply, “Julie, I’ll make the change now. Would you like to show them what happens when you change the booking? I’d never have thought of booking the ten o’clock one.”

And if she’d rather get on with her work, I can open her test and tell you who wrote it. Why on earth would she have to do it all over again in front of us for it to count?

## I’m still very interested in my promotion, by the way

I can’t tell you from one Friday afternoon which of us you should promote. I’d like to change that little sentence, though.

*Julie worked out that we were keeping the original entrance when somebody changed their booking. She wrote the test. Pierre-Henry fixed the email and demonstrated both ways of booking the same visit.*

If you think Julie’s ready and you’ve already spent the money, would you mind telling her that? She could spend the next six months trying to work out how to take more initiative.

By the way, do you remember the phone call at five past two?

Let’s say I asked you to wait and somebody walked round to fetch you so you wouldn’t miss your visit.

I haven’t the foggiest idea who that was.

I was going to finish the article here. I’ve just realised I’ve gone to an awful lot of trouble to find out who changed one line of code. I haven’t even asked who came to get you.

---

Have a look at [one of my open-source projects](https://github.com/pH-7). If you’ve ever sent me a way of reproducing a bug, would you mind [telling me under the recording](https://youtube.com/watch?v=ePFckqjJIlw) how you found it? I’d love to hear the bit that never made it into the commit. I write about these little things in [my tech newsletter](https://substack.com/@pierrehenry).
