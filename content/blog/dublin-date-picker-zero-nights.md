+++
title = "I’d Like a Room in Dublin for Zero Nights, Please"
slug = "dublin-date-picker-zero-nights"
date = "2027-01-01T14:44:51+00:00"
draft = false
description = "One night in Dublin lasts 23 hours in March. Here’s the JavaScript test I’d run before buying a date picker."
summary = "I’ll arrive on Sunday, sleep in your hotel and leave on Monday morning. Funnily enough, my little bit of JavaScript would like you to give me the room for nothing."
tags = ["JavaScript", "date pickers", "time zones", "software testing", "product engineering"]
priority = true
priority_topics = ["tech"]
original_title = "What Good Engineers Do Differently When Picking Tools"
source_youtube = "https://www.youtube.com/watch?v=GyyaccztBzw"
+++

Imagine you’ve just opened a little hotel in Dublin and you’d like me to test your booking application.

Would you have a room for me for the night, by any chance?

“Certainly, Pierre-Henry. What day would you like to arrive?”

Sunday, the 28th of March. I’ll be leaving on Monday morning, the 29th.

“Ah, there’s a little problem. You’re checking out the day you’re checking in.”

Oh, am I? How much do I owe you, then?

“Nothing whatsoever.”

Do you think you could wait until Tuesday before fixing it? I’ve a few friends who’d be very interested in spending a night in Dublin. :-)

## How much would you pay for a date picker?

In [my video on choosing your development tools](https://youtube.com/watch?v=GyyaccztBzw&t=150s), I’m talking about using a UI library and how tempting it is to ask AI to generate the component you need. A little bit further on, I’m actually looking at my notes to find out how much a licence costs.

It gave me an idea for a little test for this article. Let’s say we’ve got two calendars in front of us. You’ve generated yours and I’ve taken mine from a library. They both let me select the 28th and the 29th. So far, I’m quite happy with both of them.

I’ll give you a hand. I’ll write the bit of JavaScript that prepares the booking for your API. We’ll use it for both calendars.

And just to be awkward, I’ll pull both of them out of the application before I show you what’s gone wrong.

{{< figure src="/images/blog/which-night-did-i-book.webp" alt="A small opening high up in an old stone wall against a blue sky." title="Any chance of a room with a view?" caption="I’d quite like to be on the other side of the wall when you lock up for the night. – Photo by Pierre-Henry" >}}

## I did try it in January

For this example, both calendars give me a JavaScript `Date` at midnight on the day I’ve selected, in the time zone of the computer I’m using. I’ve used the numeric constructor below so you can try it without installing either calendar.

By the way, if you’re in New Zealand, I’d quite like you to have a look at my January reservation as well.

```javascript {linenos=false}
function book(arrival, departure) {
  return {
    checkIn: arrival.toISOString().slice(0, 10),
    checkOut: departure.toISOString().slice(0, 10),
    nights: Math.floor((departure - arrival) / 86_400_000)
  }
}

console.log(book(new Date(2027, 0, 1), new Date(2027, 0, 2)))
console.log(book(new Date(2027, 2, 28), new Date(2027, 2, 29)))
```

January is month zero and March is month two in this constructor. I saved it as `hotel.cjs` and ran it with Node.js 22 on my Mac.

```bash {linenos=false}
TZ=Europe/Dublin node hotel.cjs
```

```text {linenos=false}
{ checkIn: '2027-01-01', checkOut: '2027-01-02', nights: 1 }
{ checkIn: '2027-03-28', checkOut: '2027-03-28', nights: 0 }
```

Would you have a look at the second line for me? And I haven’t even installed your date picker yet!

## Could you show me where Monday’s gone?

I printed the two March values with `toISOString()` before cutting off the time. The `Z` at the end tells you I’m looking at UTC.

```text {linenos=false}
2027-03-28T00:00:00.000Z
2027-03-28T23:00:00.000Z
```

I quite like the second line. If I ask you where my Monday’s gone, you can put your finger on it. There it is, at eleven o’clock on Sunday evening in UTC.

At the beginning of Sunday, Dublin is on UTC. By the time we get to Monday, the clocks have gone forward an hour. There are 23 hours between those two midnights.

And what did I do? I asked you how many complete lots of 24 hours you could fit into 23 hours. You gave me the right answer. Then I had the cheek to call it `nights`.

Mind you, I’m not going to let you get away with replacing `Math.floor` with `Math.round`. Try it. My bill will be correct. Would you read out the two dates on my confirmation again, please?

## Do you mind if I book the same room from New Zealand?

The hotel’s still in Dublin. All I changed was the time zone of the process making the booking. You can do the same thing by replacing `Europe/Dublin` with `Pacific/Auckland` in the command above.

What I find quite amusing is that, in January, my test for the number of nights passes. You’ve charged me for one night. You’ve also booked me in for **New Year’s Eve**. I’m arriving on New Year’s Day.

Here’s what I got for that very same selection of the 1st and 2nd of January.

| Where I ran the code | Check-in sent | Check-out sent | Nights |
| --- | --- | --- | ---: |
| UTC | 1 Jan | 2 Jan | 1 |
| Europe/Dublin | 1 Jan | 2 Jan | 1 |
| America/Vancouver | 1 Jan | 2 Jan | 1 |
| Pacific/Auckland | 31 Dec | 1 Jan | 1 |

I could have had a lovely green tick against all four tests had I simply checked the number of nights. And you’d have had somebody standing at reception with his suitcase, asking you why you were expecting him yesterday.

## What I’d like you to show me before I buy your component

If you’d like to sell me a date picker, would you do me a little favour when you get to the end of your demo?

**Close the page.**

Open my reservation again, preferably in another time zone. Are you still expecting me on the Sunday? And what day would you like me to give you your key back?

For this part of the application I’d like to see this in the request.

```json {linenos=false}
{"checkIn":"2027-03-28","checkOut":"2027-03-29"}
```

If your component gives you those two strings, lovely! Send them as they are. I’d store them as calendar dates. With a picker that gives me local midnight, I’d get the day you clicked on like this.

```javascript {linenos=false}
function calendarDay(date) {
  const pad = n => String(n).padStart(2, "0")
  const month = pad(date.getMonth() + 1)
  return [date.getFullYear(), month, pad(date.getDate())].join("-")
}
```

Now, hang on a second. Would you try the following in Vancouver before you use my function anywhere else?

```javascript {linenos=false}
console.log(calendarDay(new Date(2027, 0, 1)))
console.log(calendarDay(new Date("2027-01-01")))
```

I get `2027-01-01` followed by `2026-12-31`.

The first one gives me midnight in Vancouver. JavaScript reads the date-only string in the second one as midnight UTC. At that precise moment, it’s four o’clock in the afternoon on the 31st of December in Vancouver.

So, when you tell me that both calendars give me a `Date`, I’ve still got another little question for you. **Midnight where?**

I’ve kept the calendar days as strings. I can now use UTC midnight simply to give each day a number. I’ve assumed you’ve already checked that I’ve given you **two valid dates in the right order**. I’ve put the booking through JSON as well so you can see what comes back.

```javascript {linenos=false}
const dayNumber = day => Date.parse(day + 'T00:00:00Z') / 86_400_000
const nights = (checkIn, checkOut) => dayNumber(checkOut) - dayNumber(checkIn)

const booking = {
  checkIn: calendarDay(new Date(2027, 2, 28)),
  checkOut: calendarDay(new Date(2027, 2, 29))
}

const saved = JSON.parse(JSON.stringify(booking))
console.log(saved.checkIn, saved.checkOut, nights(saved.checkIn, saved.checkOut))
```

I get `2027-03-28 2027-03-29 1`. I tried it again with the night of the 31st of October 2027. Twenty-five hours between the two local midnights in Dublin that weekend. One night as well. I repeated both tests in Auckland, Vancouver and UTC. You can charge me for one night in each case, thank you very much.

Now, if you ask me at what time my flight is landing so that you can send somebody to pick me up, I’ll give you my flight number and my arrival time, including the UTC offset. I’d hate to leave somebody standing at Dublin Airport all day holding a little piece of cardboard with my name on it.

---

Going back to [my question about choosing your tools](https://youtube.com/watch?v=GyyaccztBzw&t=353s), I’d have a look at a very specific part of the documentation before comparing prices. What does the calendar return when I select a date? What does it expect me to give it when I open my booking again? I could have written a lovely bug report for each calendar that gave me local midnight. I’d have had to assign every single one of them to myself.

Would you do one last little test for me? Change the month in both January dates from `0` to `6` and run my original function again with `TZ=Europe/Dublin`. What **two dates** did I end up booking for the night of the 1st of July?

[Leave them under the recording](https://youtube.com/watch?v=GyyaccztBzw) if you get a chance. And before you tell me how much I owe you, would you be kind enough to let me know which evening you’re expecting me?

I’ve just thought of something. If I’m checking in and out on the Sunday, would you mind putting my breakfast aside for me until Monday morning?
