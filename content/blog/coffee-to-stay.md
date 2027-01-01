+++
title = "We’ve Run Out of Takeaway Cups. Who Turned the Coffee Off?"
slug = "coffee-to-stay"
date = "2027-01-01T15:50:41+00:00"
draft = false
description = "What I’d ask the person behind the counter before writing a single line of code to mark a product as sold out."
summary = "You tried to order a flat white on your phone. Five minutes later you walk into the café and catch me drinking an espresso."
tags = ["product engineering", "software engineering", "hospitality", "user experience", "software testing"]
priority = true
priority_topics = ["tech"]
original_title = "Why Every Software Engineer Must Think Like a PRODUCT ENGINEER Now"
source_youtube = "https://www.youtube.com/watch?v=LVqP7z-1fQY"
+++

“Sorry, we’ve run out of coffee.”

“Oh really? Where did you get yours from, then?”

You’ve been trying to order a flat white on your mobile phone. You pop into the café to see what’s going on and there I am, thoroughly enjoying my little espresso.

“I made it here.”

Oh, wonderful! Would you mind making me one as well?

“Are you staying in?”

Well, I am now. Does it make any difference?

Apparently, it makes a hell of a difference to the software engineer who’s been working on the application you used to order your coffee on the way over.

That would be me. :-)

{{< figure src="/images/blog/coffee-to-stay.webp" alt="A small white espresso cup and saucer on a green café table." title="I’ll have mine here, thanks." caption="I’ll have mine here, thanks. At the café inside Mál og menning bookshop in Reykjavík, Iceland. – Photo by Pierre-Henry" >}}

## Didn’t you write the application?

I used to work on [back-office software for Zambrero](https://youtube.com/watch?v=LVqP7z-1fQY&t=351s). And there’s something I’d strongly recommend you do if you’re a software engineer and you’re lucky enough to be working on this sort of product.

Take your laptop with you and go and work in one of the restaurants.

By the way, when I say work in the restaurant, I can quite easily see myself putting my headphones on, connecting to the Wi-Fi, opening my IDE and spending the whole morning developing a new feature. I’m very good at doing that. I could have stayed at head office and saved myself the trip!

[Give the people working there a hand](https://youtube.com/watch?v=LVqP7z-1fQY&t=401s). Place an order. Have somebody show you what you’ve got to do when a delivery arrives. If you can spend a week there, even a few weeks, do it. See how long it takes before you need somebody to explain one of your own features to you.

Imagine how funny that must be for the person who’s been using your application for the last two years.

“Sorry, how do I do this again?”

“Didn’t you write it?”

Yes, well, that’s precisely why I’m asking you.

Let me give you a little example. The coffee shop is fictitious. You can try this with two of your colleagues and a couple of mobile phones.

## My little demonstration works beautifully

You’d like to be able to mark something as sold out. Fair enough. I add a little tick box next to each item in the back office. I’ve even given you a search field so you can find the product fairly quickly.

I do my little demonstration. You’re sitting next to me with your mobile phone. I tick *Sold out* next to the flat white, you refresh the page and, sure enough, you can’t order a flat white any more. I untick it. There you go, you can order it again.

Now it’s my turn to look after the café. You can go back to the office.

I’ve just used the last takeaway cup.

I go into my lovely little application, type in *flat white* and tick the box. I do the same for the cappuccino, the latte and so on. I’m halfway through the list when you walk in and ask me for a flat white.

“Sorry, I can’t put it through the till.”

“Why? You’ve just made me one.”

Well, yes. I’ve got plenty of cups and saucers. How am I going to charge you for it? I’ve just told the till I haven’t got any flat whites.

And while I’m trying to sort this out, somebody’s ordered a hot chocolate to take away.

Oh dear. I wonder how many teas I’ve sold as well.

Do you know what I’d be very tempted to do at this stage? Untick everything, put a little handwritten sign on the door and get on with my work.

I can almost hear myself at head office explaining to you that, unfortunately, some of the staff still prefer to use a piece of paper.

## Could you read me what you’ve written on the door?

*No takeaway drinks today. Sorry!*

It took me a few seconds to write that. Why on earth did I spend all that time looking for a cappuccino?

What I particularly like about the little sign is that you can come in and ask me a question.

“Pierre-Henry, I’ve got my own cup. Is that all right?”

Oh, of course! Come in. What would you like?

There you are. I’ve already had to change what I wrote on the door. And if I’d gone back to the office as soon as I’d seen the sign, I’d have been quite happy to develop a feature allowing you to switch off all the takeaway orders for the day.

Incidentally, you can still take your sandwich away. I’ve got plenty of paper bags.

This is the bit I find so interesting about [working as a product engineer](https://youtube.com/watch?v=LVqP7z-1fQY&t=304s). I’ve got a perfectly good reason for making each of those changes. How far do you think I’d have got asking a colleague at head office whether they preferred a tick box or a drop-down list?

## How would you test it?

Let’s say you and I run the café. We’re quite happy to fill your own cup at the counter. For mobile orders, we use our own takeaway cups. We’ve got one size of disposable cup for all our hot drinks. The café next door belongs to us as well.

Here’s the little test I’d write with you. We’ll call our two cafés A and B. Both have coffee, tea, milk, sandwiches and everything else they need. Café A has just run out of paper cups.

| What I’d like to order | Can you sell it to me? |
| --- | --- |
| A flat white in a china cup at A | Yes |
| The same flat white in a paper cup at A | No |
| A tea in a paper cup at A | No |
| A tea in my own cup at the counter at A | Yes |
| A takeaway sandwich at A | Yes |
| A flat white in a paper cup at B | Yes |

Do you see the two tests I’m particularly interested in? I’d like to be able to buy **the same drink in a different cup**. And I’d like you to refuse to sell me **a different drink in the same paper cup**.

If all I ever try to buy is a takeaway flat white, my very first version passes the test beautifully.

As a developer, I’d be quite tempted to go a little bit further. I could have a table with all the different types of packaging, link each one to the products, keep track of how many cups we’ve received, deduct one every time I sell you a coffee…

By the way, when you dropped that sleeve of cups on the floor this morning, did you go into the back office to let me know how many you’d thrown away?

I thought so. :-)

I’d be quite happy to start with one question for the person working at café A. *Have you got any takeaway cups left?* If the answer is no, any order that requires one of those cups will have to wait. We can use that very same rule when we display the menu and when we accept the order.

And I’d leave the rest of my stock management application for another day.

## You were halfway through ordering when I put the sign up

There’s one thing I’d love you to try with a colleague before you show me what you’ve developed.

Open the application on your phone, select café A and put a takeaway coffee and a sandwich in your basket. Leave the phone on the table. Ask your colleague to mark the cups as unavailable at A.

Now pick up your phone and carry on with your order.

If you’ve just shown me how beautifully the coffee disappears from the menu, you’ll appreciate why I asked you to leave the phone on the table. I’ve already been through the menu. I’m on the payment page.

I’d like the server to check again when I submit the order, before taking my money. And please, could you leave my sandwich in the basket? I spent ages choosing it. Give me the option of going ahead with just the sandwich and show me the new total before I pay.

Now try it the other way round. Leave the menu open while your colleague brings in a box of cups and marks them as available. Can I order my coffee again? How would I know I could? I can spend the whole morning sitting here looking at *Currently unavailable* and your server will never hear from me. If the only time you check is when I press *Order*, you’ve disabled the very button I need to press to get in touch with you.

I’d try refreshing the availability when I come back to the app. For the chap who’s been staring at his screen all this time, I’d give him a little *Check again* link. I’d be interested to see whether he finds it before going next door.

There’s somebody else I’d like to have a word with as well. Who’s going to tell the application we’ve got cups again?

“The person who gets the delivery.”

Lovely. Show me where you’d put the box of cups when it arrives. Would you have your laptop with you there?

That’s where I’d like to spend a bit of time with you tomorrow morning. I’ve got a feeling we’re going to move my little tick box.

And if you’re wondering why I get so excited about [removing features](https://youtube.com/watch?v=LVqP7z-1fQY&t=497s), I’ve just managed to get rid of an entire stock management system before writing a single line of code.

Would you mind keeping an eye on the café for five minutes? I’m going next door.

“What for? We’ve got coffee here!”

I know. I’m going to borrow some cups.

---

If you’ve ever had to put up a handwritten sign to get round a piece of software, I’d love to know what you wrote on it. Leave it under [the video on my YouTube channel](https://youtube.com/watch?v=LVqP7z-1fQY). If it happens to be one of [my open-source projects](https://github.com/pH-7), do tell me which one. I’ll have a look!
