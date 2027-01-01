+++
title = "My AI Agent Has Booked the Repair. Which One of Us Is Staying Home?"
slug = "ai-agent-waiting-for-the-repair"
date = "2027-01-01T15:16:01+00:00"
draft = false
description = "A broken cooker, an empty calendar and a small test for an AI scheduling agent. Can I leave the house after it books the repair?"
summary = "My agent has saved me a five-minute phone call. I’d be delighted if you could tell me what it’s done with the rest of my morning."
tags = ["AI agents", "product engineering", "software testing", "automation", "user experience"]
priority = true
priority_topics = ["tech"]
original_title = "Curiosity Opens Opportunities Most People Never See"
source_youtube = "https://www.youtube.com/watch?v=xUPolXA74bU"
+++

I’ve a little feature request for Git.

Any chance of putting me in a second worktree?

I’d leave one Pierre-Henry at home to open the door for the chap who’s coming to repair my cooker. The other one could go for a walk.

In one of my videos, I start off explaining how much I enjoy [working in parallel with Git worktrees](https://youtube.com/watch?v=xUPolXA74bU&t=46s). Three minutes later, I’m wondering [what to do if my cooker packs up](https://youtube.com/watch?v=xUPolXA74bU&t=214s). I can’t very well ask a coding agent to come round with a screwdriver.

I’d love to delegate the phone call, though. I’d quite happily spend an evening figuring out how to save myself five minutes on the phone. If you’re a software engineer, I’m sure you’ll be very understanding. :-)

Let’s carry on with the cooker, if you don’t mind. Imagine you and I are developing the application together. You do the demo. I’ll be your first customer.

## I’ve got absolutely nothing on tomorrow morning

I’ve asked your agent to find the first available appointment that doesn’t clash with anything in my diary. I’ve given it permission to go ahead and book it.

You’ve found somebody who can come tomorrow between eight and twelve. You’ve checked my calendar, made the appointment and sent me the confirmation.

Wonderful! You can close your laptop now.

Fancy coming for a walk along the beach tomorrow morning?

What do you mean, I can’t?

Oh, yes. The cooker!

{{< figure src="/images/blog/waiting-for-the-cooker.webp" alt="An empty sofa by a window, with a small table and a radiator beside it." title="Which one of us is staying in?" caption="I can run several agents in parallel. I’ve only got one of me to sit here and listen for the doorbell. – Photo by Pierre-Henry" >}}

Go back a minute. I told you I’d nothing on tomorrow. That’s precisely why I wanted to go for a walk.

I’ve saved five minutes on the phone and I’ve agreed to stay in for up to four hours.

Let’s rewind a little bit. You’re the one coming to repair my cooker this time. I’ll phone you myself.

## Can you tell me roughly when you’ll be here?

You tell me you’ll be over some time between eight and twelve.

Am I your first customer? Ah, you’ve somebody else to see beforehand and you’ve no idea how long you’ll be there.

Fair enough. I’m a software engineer. I’d be the last person to ask you how long it’ll take to fix something you haven’t seen yet. :-)

Would you be able to give me a ring when you leave the other person’s place?

Ah, great, thanks a million!

Sorry, just before you go, how far away will you be?

You’ll be just round the corner.

Ah, in that case, by the time you’ve finished telling me you’re on your way, you’ll be at my front door. It’ll take me twenty minutes to walk back from the beach.

Now suppose you can give me half an hour’s notice. I’ve got my phone with me. Twenty minutes to walk back, ten minutes to spare. Lovely. You can still come between eight and twelve.

Print out my diary for each of those two examples. I’ll give the two pages to a colleague of yours.

**Can your colleague tell me which of the two bookings allows me to go out?**

## Could you scroll up a little bit?

When you’ve written the calendar integration yourself, it’s very satisfying to see the appointment pop up there. I’d probably have shown you exactly the same thing.

I’d like to read the reply you received.

Did you ask him to ring me? Did he agree? Did he say he’d try? Or did you put a reminder in **my** calendar to ring **him**?

I particularly like the last one. I’ve developed an application to save myself a phone call and it’s just reminded me to make it.

Here’s a little test for the two of us. Let’s make the very same booking twice in our test environment. Give the agent one of these replies each time.

*I’ll ring you at least half an hour before I arrive.*

*I’ll probably ring you at least half an hour before I arrive.*

At eight o’clock I ask your agent if I can go out for a walk. I tell it I’ll have my phone with me and I’ll be twenty minutes away at the most.

Would you mind showing me both answers side by side?

I’d be very happy with a yes for the first one. For the second one, I’d like to know that I might miss you if I go out. I’d be particularly annoyed if I came home, found your little card in the letterbox and had to ring you to make another appointment.

Leave out *probably* and change something on my side now. I quite like this beach of yours. How about going as far as the other end? It’ll take me forty minutes to get back. Can I wait for your call before turning round?

You’ve promised me half an hour. Where am I going to get the other ten minutes from?

I’d keep the original reply and the time it takes me to walk home in each test. When I review your pull request, I can point to the very word that made me change my mind about leaving the house. If I only check the date and time in the calendar, my test passes even if the agent tells me to go out on all three occasions.

## There’s somebody else trying to get some work done

How’s the chap with the screwdriver getting on, by the way?

He’s just got his tools out. My application rings him to find out how long he’s going to be. He tells it he doesn’t know yet. A few minutes later, my application, which is extremely keen to be of assistance, has another go.

I’m explaining to you how important it is for a software engineer to concentrate on one thing at a time. Meanwhile, I’ve written a lovely little application to interrupt somebody else while he’s working.

I wonder how you’d get on trying to sell him a subscription.

One of the things I like about developing an application internally is being able to sit beside [one of my colleagues](https://youtube.com/watch?v=xUPolXA74bU&t=360s) and ask them why on earth they have to do something that particular way. Occasionally, I’m the one who’s written it that way.

I’d love to sit beside the person who takes the bookings. What do people ring back to ask *after* they’ve received their confirmation? If I could only listen to one of those two phone calls, I’d take the second one.

## You can come any time on Friday

Hang on a second. What about Friday?

Let’s say I’m waiting for a parcel on Friday. They’ve been exceptionally precise about the delivery. It’ll be some time on Friday.

If you can come on Friday as well, you can come whenever you like. You needn’t ring me. I’ll be there.

And there was I, wondering whether we’d need a mobile application to work out how far away I was from home. You can hear me [debating which type of application to develop](https://youtube.com/watch?v=xUPolXA74bU&t=87s) in the recording. For the cooker, I’d start with a question.

**Which day are you going to be at home anyway?**

Now, you might quite rightly ask me why on earth I didn’t put the walk in my calendar.

When you made the appointment, I hadn’t even asked you whether you fancied coming along.

As a matter of fact, I’m still waiting for you to tell me what time suits you.

---

If you’ve automated something for yourself, [tell me what you still have to do afterwards](https://youtube.com/watch?v=xUPolXA74bU). Then have a look at [my open-source projects](https://github.com/pH-7) and ask me the same question. I’ve a funny feeling I’ll be rather busy answering you.
