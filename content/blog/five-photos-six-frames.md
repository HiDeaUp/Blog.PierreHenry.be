+++
title = "I Gave My Thumbnail Maker Five Photos. Where Did the Sixth One Come From?"
slug = "five-photos-six-frames"
date = "2026-12-31T01:08:47+00:00"
draft = false
description = "While porting my Mac thumbnail maker, I tried five photos in six frames. Run the same test, then try sharing the result after declining Photos access."
summary = "I’ve managed to check in for my flight while the app builds. My boarding pass is in my Wallet. Where’s my thumbnail?"
tags = ["Capacitor", "iOS", "Electron", "JavaScript", "image processing"]
priority = true
priority_topics = ["tech"]
original_title = "I Ported My macOS Thumbnail App to iPhone"
source_youtube = "https://www.youtube.com/watch?v=QvFA3DntF88"
+++

I’ve got my boarding pass!

I’m very pleased about it, by the way. I’ve got a flight to catch. I’ve checked in, I’ve had a look in my Wallet and, yes, it’s there.

Now, what was I showing you?

Ah, yes. I was building an iPhone application with you!

I find it quite amusing watching that part of my recording again. I’m telling you how easy it is to get distracted when you have several coding agents working in parallel. In the meantime, I’ve shown you another application, had a look at some Go code, worked on an example for my students and checked in for my flight.

I can tell you precisely where my boarding pass is. Where’s my thumbnail?

## Would you mind leaving your Mac at home?

I wrote a little application for myself to generate thumbnails for my videos. I did a first version of it, then rewrote it, and I was very happy with the one I had on my Mac.

There was just a little inconvenience. Occasionally, when I wanted to use it, I didn’t have my Mac with me.

I had the photographs. I even had the phone I’d taken them with. To use my own software to put a few of them next to one another, I had to go and get a computer.

You could suggest I use another application. Absolutely! I actually went through a few of them while I was recording. At one stage I was looking at an application advertising ten thousand templates.

I’d have been delighted with one of mine, thank you very much!

I like the simplicity of being able to choose my photographs, play around with the way I want to display them and get my image. And I like doing the whole thing locally. It seemed a bit comical to have written the application exactly the way I wanted it and then have to go looking for somebody else’s when I went out.

{{< figure src="/images/blog/five-photos-six-frames.webp" alt="My laptop on the grass by the harbour, with the masts of the boats in the background." title="Would you mind putting the harbour in the first frame for me?" caption="Would you mind putting the harbour in the first frame for me? – Photo from Pierre-Henry’s collection" >}}

## Can I have five photos, please?

If you’d like to see what was involved in bringing the application over to the iPhone, I’d like you to have a go at something before we look at the source code.

Give me five photographs and draw two rows of three rectangles on a piece of paper.

I’m going to put my first three photographs at the top, the fourth one at the bottom left and the fifth one in the middle of the second row.

What would you like me to put in the bottom right-hand corner?

There’s absolutely nothing complicated about drawing six rectangles. I can do it on my Mac. You can do it on your iPhone. We can both show each other a beautiful screenshot with six photographs in it, and I still haven’t the slightest idea whether we’ve built the same application.

Do you think we’d have asked ourselves that question if I’d given you six photographs?

You might decide to leave a space. You might like the last photograph so much that you’d give it twice as much room. I might repeat one. Or you might be putting your hand up and asking me why on earth I’ve chosen a layout with six spaces when you’ve only given me five photographs.

All very good questions. So, what does my application actually do?

## I’ve been to the harbour twice, apparently

Let’s give the photographs names. The first one is the harbour. Then I’ve got a coffee, a garden, a book and a plant.

Here’s the little exercise I ran with the mobile thumbnail engine. If you have a copy of the project, start Node in the root of the repository and paste this in. You can leave your personal photographs exactly where they are. For this particular exercise their names will do beautifully.

```js
const engine = require('./mobile/thumbnail-engine');
const photos = ['Harbour', 'Coffee', 'Garden', 'Book', 'Plant'];

const layout = engine.resolveLayout('auto', photos.length);
console.log(layout.key);
console.log(engine.selectImagesForLayout(photos, layout));
```

I get `2x3`. And if I lay out the six entries in the order I’ve received them, I get this.

| Left | Middle | Right |
| --- | --- | --- |
| Harbour | Coffee | Garden |
| Book | Plant | Harbour |

Ah! There’s my harbour again.

Now remove the plant. Do you think I’m going to get two coffees?

I’ll give you a little bit of time to think about it. If you’ve got Node open, try the following in the same session. I’m going to let the application choose the layout all over again.

```js
const four = photos.slice(0, 4);
const smaller = engine.resolveLayout('auto', four.length);
console.log(smaller.key, engine.selectImagesForLayout(four, smaller));
```

I get the coffee once. With four photographs, the automatic layout has changed to two rows of two. The harbour, the coffee, the garden and the book all appear once.

By the way, I can get you two coffees if you’d like. Keep the four photographs and ask me for the six rectangles you originally drew.

```js
const fixed = engine.resolveLayout('2x3', four.length);
console.log(engine.selectImagesForLayout(four, fixed));
```

There you go. Harbour, coffee, garden, book, harbour, coffee. You and I can take exactly the same four photographs, on exactly the same telephone, and have a very long discussion about whether there’s a bug in my application. One of us has chosen the grid. The other one has let the application choose it.

That’s why I’d put the layout I asked for in your bug report. If you send me a screenshot with six frames and ask me to reproduce the problem with four photos, there’s a good chance I’ll leave the setting on automatic and spend the afternoon trying to find your second coffee.

## Which part of my Mac application did I bring along?

The desktop application uses Electron. I’ve got the `sharp` package doing the image processing on that side. For the iPhone version I used Capacitor. The mobile engine draws the thumbnail on the device using Canvas.

I was actually quite happy when I saw Capacitor come up during the recording. I’d used it before. And then I spent a little while trying to remember the name of another framework I’d used years ago.

Apache… Apache what?

Cordova! Apache Cordova.

Anyway, if I open the two projects side by side, I’m much more interested in showing you my five photographs than in showing you how similar I’ve managed to make the two lots of code.

I can tell you exactly what I’d like to see when you pick five images on automatic. I can give you their order. I can tell you which one I expect to see twice. And if tomorrow you decide to do the whole lot in Swift, I’ll be more than happy to lend you my harbour, my coffee, my garden, my book and my plant.

I’ll even let you choose a completely different way of drawing them. I’d still like my thumbnail back, please. All 1,280 by 720 pixels of it.

## Can I send it to you without saving it to Photos?

This is the bit I particularly like. I can see the thumbnail on my iPhone. I tap on it to save it to Photos. Suppose I don’t give the application permission to add it to my photo library.

Have I just lost the work I’ve done?

I’ve been through the trouble of choosing my photographs. I’ve put them in the order I want. I’ve adjusted the spacing between them. You’ve shown me the result. I’m very pleased with it. All I wanted to do was send it to somebody.

Would you mind letting me do that?

If you have a look at the mobile application, when I generate the thumbnail I keep the resulting PNG in memory. I can use it to show you the preview. If I tap Save, I ask for permission to add it to Photos. If I tap Share, I can give the very same image to the native share sheet, where you can choose what you’d like to do with it.

Here’s a slightly more interesting exercise than tapping on Save and seeing whether you get an image in Photos.

Decline the request to save it. Stay exactly where you are. Can you still see your thumbnail? Can you share it without being asked the very same question again?

There are twenty tests between the mobile saving and layout test files. All twenty passed when we ran them for this article. Have a look at the two I’m particularly interested in. One checks that if I decline permission, the application leaves the Save button available and doesn’t try to save. The other checks that when I share my thumbnail, the application doesn’t ask for permission to add it to Photos.

There’s a little detail I’d be very careful about. We’ve simulated the replies from the native part of the application in those tests. And we started the second test with a fresh application. You and I are going to do the two things one after the other on the same phone, with the very same image. I’d love you to try that before you tell me you’re happy with the port.

And once you’ve finished doing that, go back and change the spacing between the photographs. Would you still let me send the old one? As soon as I change that setting, the preview disappears. I have to generate my new thumbnail before I can send it.

## My flight was considerably easier to check

When I’d finished checking in, I opened my Wallet. There was the boarding pass. I could close the application I’d used to check in and go about my business.

When I’m working on something I enjoy, I’m quite capable of spending my afternoon looking at the icons being generated, starting a build, opening another project while I’m waiting and coming back to the first one to see how far we’ve got. You can actually watch me doing it.

I’d like to finish the demonstration a little bit differently.

Close my thumbnail maker for a second, would you?

Open Photos. If you chose to save it, would you show me the image? And if you chose to send it to me instead, would you let me open it on my phone?

Beautiful! I can see the harbour.

Twice, actually.

---

Here’s [the mobile code](https://github.com/pH-7/Thumbnails-Maker/blob/main/mobile/app.js) in [my thumbnail maker](https://github.com/pH-7/Thumbnails-Maker). Try it with five of your own photographs. I’d love to know which one you put first once you knew you’d be seeing it twice!
