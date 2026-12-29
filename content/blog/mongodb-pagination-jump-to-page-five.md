+++
title = "MongoDB Pagination: What If I Want to Jump Straight to Page Five?"
slug = "mongodb-pagination-jump-to-page-five"
date = "2026-12-29T20:26:00+00:00"
draft = false
description = "Compare skip and limit with cursor pagination in a MongoDB gym search. Try the same four records, insert one more gym and see which result turns up twice."
summary = "A tiny gym directory shows how a result can appear twice, why a cursor needs two fields and what you give up when you remove page numbers."
tags = ["MongoDB", "API design", "TypeScript", "pagination", "software engineering"]
priority = true
priority_topics = ["tech"]
original_title = "Think Like a Top Engineer: Solve Problems Fast"
source_medium = "https://medium.com/@phenrysay/629bf4f1e56a"
source_youtube = "https://www.youtube.com/watch?v=aBPsYLzkjwQ"
+++

I was fairly convinced I should change the pagination in my gym search API. I had the service open in VS Code. I could see the offset and the limit. I was thinking about the number of gyms I’d eventually like to have in there.

So I asked GitHub Copilot about it. And, funnily enough, it suggested keeping what I had.

Then I thought of the person who’s on page one and fancies going straight to **page five**. What on earth am I going to put in the cursor?

{{< figure src="/images/blog/gym-search.webp" alt="An empty gym with weight benches beside tall windows." title="How many pages would you go through to find this gym?" caption="How many pages would you go through to find this gym? – Photo by Pierre-Henry" >}}

## Try it with four gyms

In [my facility search service](https://github.com/FitnessPie/gym-facility-search-api/blob/main/src/facilities/facilities.service.ts), I use MongoDB. The service sorts the results, skips a number of documents, takes a limited number and runs a separate count for the pagination details.

Say you ask for two results at a time, sorted by name. Here's a much smaller version you can try in a scratch database with `mongosh`. I'm using short integer IDs so you can see which gym is which.

```javascript
const gyms = db.getCollection("pagination_example")
// Start with a fresh collection for each run.
gyms.insertMany([
  { _id: 1, name: "Atlas" },
  { _id: 2, name: "Bay" },
  { _id: 3, name: "Bay" },
  { _id: 4, name: "City" }
])

const order = { name: 1, _id: 1 }
const page = n => gyms.find({}).sort(order).skip((n - 1) * 2).limit(2).toArray()

page(1) // Atlas 1, Bay 2
page(2) // Bay 3, City 4
```

Why have I added `_id` here? Imagine you and I both have a gym called Bay. If I sort on the name alone, which one of us is going to be on the first page? The [service builds its sort from one field](https://github.com/FitnessPie/gym-facility-search-api/blob/main/src/facilities/facilities.service.ts). I'd fix that tie before changing how anybody gets to the next page.

Now let somebody add a gym while you're reading page one.

```javascript
gyms.insertOne({ _id: 5, name: "Arc" })
page(2) // Bay 2, Bay 3
```

You've seen Bay 2 already. The sort is perfectly deterministic. I've just asked MongoDB to skip the first two gyms in a list that's changed since you looked at it.

## What did you see last?

If you're scrolling down on your phone, I can ask a different question. What comes after the last gym I sent you?

```javascript
const last = { name: "Bay", _id: 2 }
gyms.find({
  $or: [
    { name: { $gt: last.name } },
    { name: last.name, _id: { $gt: last._id } }
  ]
}).sort(order).limit(2).toArray() // Bay 3, City 4
```

Leave out the second condition and you've just lost the other Bay! That's the test I'd keep. It costs me two documents with the same name.

That example assumes ascending order and the same filters throughout. In a real request, keep the city filter alongside the `$or` and restore the original BSON types when you decode the cursor. If you change the city, start again. If a gym changes its name, it can move across the boundary. A cursor tells me where I stopped. It doesn't freeze the directory.

For that particular query I'd try an index on `{ name: 1, _id: 1 }` and inspect the execution plan with the filters people actually use. [MongoDB explains why a large skip gets expensive](https://www.mongodb.com/docs/manual/reference/method/cursor.skip/). I’d time the count separately on a cache miss. The service runs both queries in parallel, so I can speed up the page query considerably and still be waiting for the count. Switching the query for the next two gyms to a cursor won't make an exact total any cheaper.

## I'd still like to click on five

With 20 gyms per page, I can ask for page five immediately by skipping 80. With the cursor above, I'd need to know which gym came 80th. You might already have that boundary if you've visited page four. On your first visit, where am I going to get it from?

That's why I'd keep numbered pages for a directory where people jump around, and try the range query for a feed where you just carry on scrolling.

If you're reviewing a similar change, draw the bottom of your results page before you open your editor. Pick the link furthest from the one you're on. Can you make that request with the information you have right now?

You can [try the search on the project itself](https://github.com/FitnessPie/gym-facility-search-api). For a quick test, remove the second branch of the `$or` in the example above. Which of the two gyms disappeared from your results?
