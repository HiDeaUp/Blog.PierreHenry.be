+++
title = "Four Apps Call My API. Which of the Two Projects Is the Florist’s?"
slug = "one-api-four-clients-two-websites"
date = "2026-12-29T23:15:09+00:00"
draft = false
description = "I’m designing a REST API for iOS, Android, Electron and the web. Two identical project names give me a rather good reason to delay writing the controller."
summary = "If you tell the iOS developer to open p2, it works beautifully. Where did the person holding the phone get p2 from?"
tags = ["API design", "TypeScript", "NestJS", "product engineering", "REST"]
priority = true
priority_topics = ["tech"]
original_title = "Plan, Prototype, Build: How Senior Engineers Actually Ship Great Products"
source_medium = "https://medium.com/@phenrysay/202ee39e39d9"
source_youtube = "https://www.youtube.com/watch?v=HN2OqzRNMCM"
+++

Let’s say you’ve just hired me as a contractor to design and develop your API.

I’ve got an iOS developer, an Android developer, somebody looking after an Electron application and a web developer waiting for me.

Fair enough. I quite like NestJS and TypeScript. I could use MongoDB, return JSON, go with REST. I’ll document my endpoints with OpenAPI so that everybody can get on with their work.

I’ve got one little question for you, though.

Could you send me the email where the client asked for this particular feature?

Ah, yes, of course, Pierre. I sent it to you yesterday.

So I open Gmail. Oh, my goodness, have a look at what’s just come in! I’ve got to read this. I open the email, read it, deal with it and close Gmail.

Did I find your email?

I’m sure you’ve done that as well. You’ve opened your inbox to look for one particular email. Five minutes later, you’ve answered somebody else’s and you’ve completely forgotten why you opened your inbox in the first place.

I find it quite amusing how easily I can do exactly the same thing in my IDE. I open it to find out what an application needs to do, I see an interesting bit of code I’d like to improve and, my goodness, I can be extremely productive for the next couple of hours.

Mind you, you’re still waiting for me to tell you what to display on your iPhone.

## Which one is the florist’s?

Let me give you a little exercise you can actually try with your team. For the sake of the example, imagine we’re building a client management application for a freelancer.  You’d like me to give you a list of your projects.

{{< figure src="/images/blog/water-lilies.webp" alt="Yellow water lilies scattered across a pond at the edge of a wood." title="You’ve called them both Website. How do I know which one belongs to the florist?" caption="You’ve called them both Website. How do I know which one belongs to the florist? – Photo by Pierre-Henry" >}}

I’ll send the four of you exactly the same little bit of JSON. We can do the whole exercise without starting a server.

```json
[
  { "id": "p1", "name": "Website" },
  { "id": "p2", "name": "Website" }
]
```

Which one are you going to open?

I love this example because, from a purely technical point of view, I can tell you these two records are quite distinct. Have a look at the IDs. And if you’re the chap developing the iOS application, you could very easily open the right project for me. All I have to do is tap on the right one.

Well, which one is it?

I’ve got two clients. I’m building a website for each of them. I’d like to have a look at the one I’m doing for the florist. How on earth am I supposed to know that it’s `p2`?

Now, I could ask you to rename all your projects. Incidentally, I do find it quite funny that I’ve just been asked to build you an application to manage your clients and I’m already giving you additional work to do.

## What were you looking at just before you opened this list?

I’d ask each of the four developers to send me the screen they’d just come from.

Let’s say that on the website, I’ve just opened the florist’s profile and clicked on *Projects*. Well, I already know who the client is. I’d be quite concerned to see the other client’s website in there, actually.

On my phone, imagine I’ve just opened the application and I’m looking at *All my projects*. Ah, well, now I’d quite like you to give me the name of the client.

You see how quickly I went from being quite convinced I needed to add a field to my response to wondering which list I was giving you in the first place?

I deliberately gave you two projects with the same name. If I’d put *Website* and *Mobile application* in my little example, you’d probably have picked the right one straight away and we’d have carried on developing the whole thing, quite happily.

Now try it on the desktop application. And on Android. You might find you’ve got two different ways of getting to that very same screen on Android alone.

At this stage, I’d be quite happy for you to send me a screenshot with the two projects on it. Where did you put the client’s name? How much room did you have? Did you have to make another request to get it?

Those are the things I’d like to know before deciding what I’m going to cache.

## Can I ask you to read those two lines on your phone?

Suppose you tell me you need to display the two names together on the phone. I’d be quite happy to send you this little example and have you try it out.

```json
[
  { "id": "p1", "name": "Website", "clientName": "Gym" },
  { "id": "p2", "name": "Website", "clientName": "Florist" }
]
```

I’ve got a question for the developer looking after the website. If you add a project to the florist’s list from the browser, are you going to send me the word *Florist*? How about the day your other florist rings me up to have a website developed as well?

*Pierre, for goodness’ sake, give each client an ID!*

Ah, well, you see, at the beginning of the exercise I gave you IDs for the projects. I hadn’t given a great deal of thought to how you’d identify the client. Now we’ve got a perfectly good reason to discuss it. And there’s another little question we can answer together. Does the person who opens the list need to see the client’s name, the ID, or both?

That’s usually the point where I have to make an effort to stay out of my IDE. I love programming and we’ve just come across quite an interesting little problem.

I’d take those two records, agree on the response with you and keep that example next to the endpoint in the documentation. It would be a shame to go back to *Project A* and *Project B* now that we’ve found out why those two websites were so handy.

Actually, there’s one more thing I’d like you to have a look at. You’ve opened the florist’s website project. You’ve finished what you wanted to do. You go back to the list.

Can you tell me which of the two you’ve just been working on?

I’ll let you play around with that one. I’m going back into Gmail. There was an email I was supposed to find.

Incidentally, if you’re wondering how I ended up with a florist as a client in my little example, [I was thinking of the chap who does the flowers for the Carlton in Cannes](/blog/hotel-florist-client-interview/).

Find two records with the same name in [one of my open-source projects](https://github.com/pH-7). What would you put beside them on a phone? I’d love to see your example. For more on naming things in code, here’s [my JavaScript guide](https://github.com/pH-7/GoodJsCode).
