+++
title = "Do I Have to Go to Paris to Search for Someone in Paris?"
slug = "near-me-brussels-paris"
date = "2026-12-31T00:56:07+00:00"
draft = false
description = "My dating site works beautifully on a phone. I’m still in Brussels, though. Try this product engineering exercise before removing the city field."
summary = "I can give you a very good demonstration of a mobile search from my chair. Would you mind if I took the phone away with me?"
tags = ["product engineering", "mobile UX", "dating software", "user testing", "geolocation"]
priority = true
priority_topics = ["tech"]
original_title = "WHY PRODUCT THINKING makes you a BETTER ENGINEER"
source_youtube = "https://www.youtube.com/watch?v=v9rOcRdpjno"
+++

I’ve just taken quite a bit of trouble to make it as easy as possible for you to enter the name of your city on your mobile phone.

You start typing. After a few letters, I suggest a few places. You tap on the right one, the keyboard disappears and you can carry on with your search.

Now, if you wouldn’t mind doing me a little favour, could you go back and have a look at the name of the city you’ve just selected?

Are you there?

You see, when I was talking about what we could have done differently with dating websites when we started using them on our mobile phones, I was thinking about all the trouble we go to as software engineers to make a search form work beautifully on a smaller screen.

While I’m at it, do you remember asking me for a search form? I’m trying to remember whether I asked you what you wanted to do with it.

## I can do the whole demonstration for you without getting out of my chair

I’ve got my laptop in front of me. I open a dating website, fill in a few details, choose a location, click on Search and there you go. I’ve got a list of profiles. I can open one, come back to my results and carry on where I left off.

I take my mobile phone out of my pocket. Would you like me to show you the mobile version as well?

Beautiful! The fields go nicely underneath one another. The photographs resize themselves. I can read everything. I’ve even remembered to bring you back to the right place in the list when you close a profile. I’m particularly pleased about that one, by the way. It’s quite annoying to go through fifty profiles, open the fifty-first one and be given the opportunity to go through the first fifty all over again!

Have a look at the two screens. Same person, same city, same results. You can sign off on my work.

Now, could I take the phone with me and leave the laptop on the table?

{{< figure src="/images/blog/near-me-brussels-paris.webp" alt="My laptop by the window overlooking the city, with its screen off." title="From here I can see the city. Which one am I looking for?" caption="From here I can see the city. Which one am I looking for? – Photo from Pierre-Henry’s collection" >}}

## I’ll be in Paris tomorrow. Could I have a look today?

Let’s say I’m in Brussels and I’m taking the train to Paris tomorrow. I’d quite like to get to know somebody in Paris. Which city would you like me to enter?

Paris, obviously.

Well, that’s very nice of you. I was just about to get rid of the field I spent all that time developing for you.

You see, there’s something very handy about the phone. Provided I’m happy to share my location, you can offer to show me people in the vicinity without asking me to type in the name of the place where I’m standing. And if I go from Brussels to Paris, you could offer me the same service again without my having to change a thing.

You can see why I like the example of Tinder. Think of the amount of work involved in building a good search results page. Now, for a minute, forget about displaying the results of my search. Show me somebody. Would I be interested in getting to know that person? I can move my thumb one way or the other. What if the other person is interested in getting to know me as well?

I find that fascinating. I could have spent the whole afternoon with you discussing how many columns we were going to have on the results page.

We haven’t even agreed we’re going to have one.

## I’ve got a little problem with my brilliant idea

I’ve just told you how much I like being able to use my location. I’m still in Brussels. Remind me again where the person I’d like to meet is?

Ah, yes. Paris.

I could get on the train, wait until I arrive in Paris, take my phone out and start looking. That would work very well as far as my software is concerned. As far as I’m concerned, I’d have loved to organise something before getting on the train!

Now you’re going to have quite a bit of fun with me. I’ve just spent twenty minutes explaining to you why I’d get rid of the search form. Am I going to ask you to put the whole thing back again?

Would you mind showing me what it says above the first photograph?

Suppose it says *Near you*. Can I tap on those two words and change them to *Paris*? And when I come back from Paris, can I change my mind just as easily?

I’d love to try that version. I’d also be quite happy for you to show me something simpler. I’ve already changed my mind twice and we haven’t written a single line of code yet.

## Which search would you say worked?

As a product engineer, I’m always interested in how we’re going to measure what we’ve just done. So, let’s give ourselves a little exercise. You can actually try this with a colleague over a coffee.

Draw a profile on a piece of paper. Draw a few more, one per sheet, so that I can actually go through them. You can use my name if you fancy. Put *Near you* at the top of each one. Give me the little pile of profiles and tell me I’m in Brussels. Ask me to find someone I could go out for a coffee with around here this afternoon.

Now take exactly the same little pile of profiles, give it to somebody else and tell them they’re also in Brussels. They’ve got a train ticket for Paris tomorrow morning. They’d love to have somebody to show them around when they get there.

Keep your pen handy. See where they point.

Did you notice I didn’t ask either of them to change the city? If I tell you to tap on *Near you*, I’ll be delighted to see how quickly you manage to tap on *Near you*.

And if you swipe through five photographs, I’ve got a lovely figure to show you at the end of the exercise. Five profiles viewed. The other person might have looked at just one, put the piece of paper down and asked me how to get out of Brussels.

Which of the two has just given me the most interesting piece of information about my application?

I’d keep the piece of paper, by the way. I’d ask the second person to take my pen and show me where they’d have expected to see the name of the city. Then I’d try their version with somebody else. It’s quite possible I’ve been so enthusiastic about getting rid of that particular field that I’ve made it practically impossible for you to find it.

## I’d like to write a test before you get on the train

I can give you a very simple test for the version we’ve just drawn. It’s the one I’d be particularly interested in running when you show me your next build.

Let’s try it with two fictitious profiles in our test data. Put one in the centre of Paris and the other one in the centre of Brussels. For the sake of the exercise, I’d like the person in Paris within my search radius and the one in Brussels well outside it.

Pick Paris. Open the Paris profile. Go back. The heading should still say *Paris*. Now, suppose the phone gives my application a more accurate reading of my position in Brussels. Refresh the results. Whose photograph do I get? Would you mind having a look at the request we’ve just sent to the server?

I can leave the word *Paris* on your screen all afternoon. If the next request uses the coordinates I’ve just received from your phone, you’ll be back in Brussels considerably quicker than you got to Paris!

I’d put a name against each of those two places in my test. Where am I? Brussels. Where have I asked you to look? Paris. As long as I do the demo in my chair looking for somebody around the corner, both answers are identical. That’s precisely why I’d keep the train ticket in the example.

And now let me tap on *Paris* and choose *Near you* again. I’d like to see Brussels. I’ll be a little bit annoyed if I have to type it in.

## Would you let me have a go?

I’ve spent years working on dating software. I love developing things. Give me the opportunity to improve a search engine and I can keep myself amused for a considerable length of time. I can do a very good job of improving the speed at which I give you a list of people in the wrong city.

That’s one of the reasons I like using the application myself, especially when I’m convinced I know it inside out. I’m the worst possible person to demonstrate how easy it is to change the city. I’m the one who put it there!

So, the next time you show me the mobile version of what you’ve been working on, I’d love you to do me a favour. Before you touch the screen, give me the phone. Tell me what I’ve come to do. And, as difficult as this might be for both of us, let me have a go at it before you show me.

You’ll know exactly when I’ve got myself into a bit of difficulty. I’ll hand you back your phone and ask you a very simple question.

By the way, do I actually have to go to Paris to do this?

---

If you’d like to give me a hand with [pH7Builder](https://github.com/pH7Software/pH7-Social-Dating-CMS), one of [my open-source projects](https://github.com/pH-7), try the paper exercise with a friend. Which bit were you dying to explain? Send me your drawing with that bit circled.
