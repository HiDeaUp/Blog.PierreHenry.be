+++
title = "Your Offline Map Works Beautifully. Provided I’ve Been There Before."
slug = "offline-map-before-the-walk"
date = "2027-01-01T17:16:47+00:00"
draft = false
description = "An offline map can pass a demo because you looked at it first. Try four small tests to see what your Download button actually saved."
summary = "I’m going to make you a lovely cup of coffee. While I’m away, would you mind downloading my walk for me? Oh, and please don’t have a look at it."
tags = ["product engineering", "mobile development", "offline maps", "software testing", "caching"]
priority = true
priority_topics = ["tech"]
original_title = "From Software Engineer to Product Engineer: The AI Shift"
source_youtube = "https://www.youtube.com/watch?v=MYm2agYfyVU"
+++

I’d like to show you something I’ve read in a newsletter. Would you mind timing me?

Start your stopwatch [when I go looking for the newsletter](https://youtube.com/watch?v=MYm2agYfyVU&t=366s).

[At 6 minutes and 40 seconds](https://youtube.com/watch?v=MYm2agYfyVU&t=400s), you can hear me selecting the Wi-Fi on my computer. I’m even telling you how the whole thing should be done automatically.

Carry on listening to me [a little bit longer](https://youtube.com/watch?v=MYm2agYfyVU&t=457s).

I’ve selected the Wi-Fi. I’m still wondering why I can’t get online.

A minute and a half. Have you seen much of the article?

I do eventually [remember the name of the newsletter](https://youtube.com/watch?v=MYm2agYfyVU&t=467s). Did you notice I only needed a second or two to tell you?

## I’m going to take you for a little walk

{{< figure src="/images/blog/one-more-bend.webp" alt="The edge of a paved path beside a rocky shore, with a small white building across the bay." title="I can see where I’d like to go." caption="I’ve left you a little bit of the path in the bottom right-hand corner. Could you tell me where it goes? – Photo by Pierre-Henry" >}}

A few minutes earlier I was [talking about what the person using your application needs](https://youtube.com/watch?v=MYm2agYfyVU&t=220s). I managed to select the Wi-Fi. You wanted to read the article. Let me give you another example.

You see the little white building over there? I’d be quite curious to see the view from the other side, looking back towards the spot where I took my photo.

Let’s imagine you’ve built an application with a few lovely walks in it. I can download a detailed map of each walk to use offline.

Do you know exactly which bit of your map I’d be interested in trying?

The bit just round the bend. The one neither of us has looked at yet.

## You can even show it to me a second time

We’re sitting in a café. You’re showing me your application on your mobile phone.

You open the walk. You show me where we’re going to start. I can see the whole bay on your screen. You enlarge the map, move along the little path, show me where you’re going to take me, etc.

Hang on a second! How do you expect me to get across there?

Ah, there’s a little bridge. You enlarge it a little bit more. Lovely!

You download the map. Once it’s finished, you switch off your Wi-Fi and your mobile data. You show me the little bridge again. You can even close the application, reopen it and show me the bridge.

There’s a little word in your demonstration that I’m particularly fond of. *Again*.

Would you mind doing exactly the same thing on my phone?

I’m going to get the two of us a coffee. Here’s the name of the walk. Download it for me, please.

**I’d like to discover the walk by myself. Don’t show me the bridge.**

## What have I already got on my phone?

Let’s suppose your application cuts the map up into lots of little squares called tiles. You’ve had to fetch the ones around the bridge to show them to me. Do you still have them somewhere on your mobile?

Go back to the beginning of your demonstration and forget to press Download.

If I can still see it, there’s a good chance you’ve just given me a lovely demonstration of your cache. I can go back to an area I’ve already looked at. Which bit of my walk did I get by pressing the button?

We’re sitting at the same table. You’ve shown me the bridge twice. How come I’m the only one who can’t find it when we both get up to leave?

## How many coffees are we going to have?

Can I borrow your emulator?

I’ll take a snapshot of my emulator once I’ve got the list of walks with their little thumbnails. No detailed map of this area yet. I’ll restore that snapshot before each attempt, with the network on.

If you reuse the phone from the second attempt for the third one, you’ll see how very easy it is to cheat. You’ve just been to my bridge!

Pick a detail your download is supposed to include. Imagine there’s a little 7 beside the bridge at a particular zoom level. Same spot, same scale, same map each time.

1. Leave the walk alone. Disconnect. Can you read me the number?
2. Open the map and find the 7. Disconnect. Can you find it again?
3. Download the walk from the list. Leave the map closed. Wait until your application tells me it’s ready. Disconnect. Now go and look for the number.
4. Open the map, find the 7 and download the walk. Wait for it to finish. Disconnect and have another look.

Each time I say *disconnect*, switch off all network access on the test device and relaunch the application offline. Leave its files alone. I want to come back to my walk after using my phone for something else.

If the first answer’s *yes*, perhaps you’ve included a map with the application. I’d go and find myself a different walk for the exercise.

Supposing I get *no, yes, no, yes*. Would you have spotted anything wrong if we’d gone straight to the fourth one?

I’d put the first and the third results next to one another. I can’t see the 7. I download the walk. I still can’t see the 7.

The third one’s the one I’d keep as a little test whenever I release a new version. If you’ve promised me that level of detail, I should get a *yes* on the third and fourth attempts, regardless of what you decide to keep in your cache.

I’d follow that little tile. Did you ask for it? Did it arrive? Where did you put it? Where did you look for it when I zoomed in? I could be saving it in one directory and looking for it in another one all afternoon.

## I’d like to see a little bit less of your map

I was [telling you how tempting it is to keep on adding features](https://youtube.com/watch?v=MYm2agYfyVU&t=303s). I haven’t finished trying out the one little button you’ve given me.

Let me make my example a little bit more awkward for you. As soon as I select the walk, you automatically display the map. There you go. I can’t possibly download it without opening it.

Fair enough. Show me the whole bay. Leave it at that. I can see the bridge. I can’t read the number. Download the walk and, once I’ve disconnected, let me enlarge that little bit of the map for the very first time. I’d do a quick check on the emulator beforehand to make sure the app doesn’t fetch the detailed tiles in the background as soon as you open the overview.

[At the end of the recording](https://youtube.com/watch?v=MYm2agYfyVU&t=548s), I’m wondering what we could measure to find out whether what we’ve developed is of any use to you.

I’d be interested in how much of the promised area I can open offline without having seen it beforehand.

Say there are ten tiles at that scale. I’ve already seen three over coffee. If I can open those same three offline and nothing else, I’ve got three out of ten on my phone. How many of the seven new ones have I got?

Go back up and enlarge my photo as much as you like. You can even count some of the stones.

What have I got behind that headland?

You could have the best Internet connection in the world. I’d still have to get off my backside and go round to the other side to take you another photo.

I’ve a fair idea which bit of the walk I’d like to download first. :-)

---

Do you ever open a booking on your mobile just before leaving home, in case you can’t get at it when you arrive? Tell me which bit of it you’d like to keep [under my recording](https://youtube.com/watch?v=MYm2agYfyVU). If you’ve spotted the same little problem in [my open-source projects](https://github.com/pH-7), tell me what you did on your third attempt. I’ll be ever so grateful if you leave the fourth one until I’ve had a go. :-)