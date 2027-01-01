+++
title = "Would You Mind Unticking the Swimming Pool for Me?"
slug = "gym-search-cache-pool-sauna"
date = "2027-01-01T11:26:33+00:00"
draft = false
description = "Try five searches on my NestJS gym API. Swap the pool and sauna, then type CITY instead of City. Count how often the service asks for the same gym."
summary = "You fancy a sauna before your swim. I’d prefer mine afterwards. Would you mind typing City in capital letters while I count the database calls?"
tags = ["TypeScript", "NestJS", "MongoDB", "caching", "software testing"]
priority = true
priority_topics = ["tech"]
original_title = "Creating a SEARCH API for FITNESS APPS (The Practical Way)"
source_youtube = "https://www.youtube.com/watch?v=8Sp-83c8wV4"
+++

Would you mind unticking the swimming pool for me? Lovely. You can tick it again now.

“Pierre-Henry, I’ve just told you I’d like a gym with a swimming pool.”

Yes, I know. I’d like to go for a swim as well. I was actually wondering whether you’d ticked the sauna first.

There’s a little bit in [my recording, about five minutes in](https://youtube.com/watch?v=8Sp-83c8wV4&t=304s), where I’m showing you how I generate a cache key. A few seconds later, I’m trying to find City Fitness Central. I get a little bit mixed up between the city and the name of the gym. Anyway, [there it is](https://youtube.com/watch?v=8Sp-83c8wV4&t=411s).

Do you know what I’d have liked to have done at that particular moment?

Leave the application running and ask you to look for the very same gym on your phone.

{{< figure src="/images/blog/city-in-the-name.webp" alt="Looking up through the branches at the buildings above a red brick façade." title="I’m already in the city. I’m still looking for the swimming pool." caption="I’m already in the city. I’m still looking for the swimming pool. – Photo by Pierre-Henry" >}}

## I’ve found three gyms in the city for you

Actually, I’ve cheated a little bit. I’ve put the word *City* in the names of three gyms. As far as my little [search service](https://github.com/FitnessPie/gym-facility-search-api/blob/408dee2c23a75092d7dec7a808c000d3255a3b50/src/facilities/facilities.service.ts#L185-L201) is concerned, you could be on the other side of the world. It looks for those four letters in the name.

For this exercise, I made up four records.

| Gym | What you’ll find there |
| --- | --- |
| City Fitness Central | Pool and sauna |
| City Baths | Pool |
| City Steam | Sauna |
| Bay Fitness | Pool and sauna |

I took the `getFacilities` method from the project, gave it an empty cache and ran five searches, one after the other. I used a JavaScript `Map` for the cache and a little stand-in for the database that applied the name and amenity filters to those four records. I wanted to count how often the service asked for the list and how often it asked for the number of matches. You can do the whole exercise without starting MongoDB or Redis.

Here are my first two calls. I left everything else at its default value. There’s room for all four gyms on [the first page](/blog/mongodb-pagination-jump-to-page-five/).

```ts
const mine = await service.getFacilities({
  name: 'City',
  amenities: ['Pool', 'Sauna'],
})

const yours = await service.getFacilities({
  name: 'City',
  amenities: ['Sauna', 'Pool'],
})
```

I got City Fitness Central. So did you. Bay Fitness has both facilities as well, of course. I’ve been a little bit unfair to the owner by insisting on having City in the name.

How many times did I call `find()`?

Once. And one call to `countDocuments()`.

Now, if I told you I’d tested the cache by comparing `mine.data` with `yours.data`, would you be happy with my test?

I could comment out the whole lot of [the cache lookup](https://github.com/FitnessPie/gym-facility-search-api/blob/408dee2c23a75092d7dec7a808c000d3255a3b50/src/facilities/facilities.service.ts#L77-L93) and I’d still have a nice green tick next to it.

## Can you type that in capital letters?

Leave the pool and the sauna exactly where they are. Type **CITY** in capital letters.

You’ve got City Fitness Central again, haven’t you?

I’ve now called `find()` twice.

That little `i` in [the name filter](https://github.com/FitnessPie/gym-facility-search-api/blob/408dee2c23a75092d7dec7a808c000d3255a3b50/src/facilities/facilities.service.ts#L231-L240) makes the search case-insensitive. By the time I get there, I’ve already asked the cache whether it’s got anything for you.

Have a look at [the few lines that put the key together](https://github.com/FitnessPie/gym-facility-search-api/blob/408dee2c23a75092d7dec7a808c000d3255a3b50/src/facilities/facilities.service.ts#L248-L273). I copy the array of amenities and sort the copy. Whether you fancy a sauna before your swim or afterwards, I end up with `Pool,Sauna` in the key.

I’ve left the name alone. So I’ve got `name:City` in one key and `name:CITY` in the other.

I quite like the fact that I can show you that by changing three letters on your keyboard. The C was already a capital.

## I’ve changed my mind about the sauna

I’m going to be a little bit less fussy now. A swimming pool **or** a sauna will do me nicely.

```ts
const either = await service.getFacilities({
  name: 'City',
  amenities: ['Sauna', 'Pool'],
  amenityMatchMode: 'any',
})
```

And, just for the fun of it, I ran my very first search again.

| Search | Gyms returned | Calls to `find()` so far |
| --- | ---: | ---: |
| City, pool and sauna | 1 | 1 |
| City, sauna and pool | 1 | 1 |
| CITY, sauna and pool | 1 | 2 |
| City, sauna or pool | 3 | 3 |
| My original search | 1 | 3 |

Have a little look at the last two lines. I’d be a good deal more annoyed if you saved me that third call to the database than I am about making the second one.

You’d have told me there was only one gym I could go to. City Baths has a lovely swimming pool, and I’ve just told you I couldn’t care less whether it had a sauna.

If you have [my service tests](https://github.com/FitnessPie/gym-facility-search-api/blob/408dee2c23a75092d7dec7a808c000d3255a3b50/src/facilities/facilities.service.spec.ts#L83-L135) open, try this in a fresh test inside the existing `getFacilities` block. Here I’m quite happy to get an empty list. I’m counting the trips I make to fetch it.

```ts
const saved = new Map<string, unknown>()
mockCacheManager.get.mockImplementation((key: string) => saved.get(key))
mockCacheManager.set.mockImplementation((key: string, value: unknown) => {
  saved.set(key, value)
})
mockFacilityModel.exec.mockResolvedValue([])
mockFacilityModel.countDocuments.mockReturnValue({
  exec: async () => 0,
})

const both = { name: 'City', amenities: ['Pool', 'Sauna'] }
await service.getFacilities(both)
await service.getFacilities({ ...both, amenities: ['Sauna', 'Pool'] })
expect(mockFacilityModel.find).toHaveBeenCalledTimes(1)

await service.getFacilities({ ...both, amenityMatchMode: 'any' })
expect(mockFacilityModel.find).toHaveBeenCalledTimes(2)
```

If you mock `get()` to always return the first result, that second assertion will fail. If you make it miss every time, the first one will fail. I’d keep the four gyms for a separate test that checks who comes back in the results.

And the capital letters? I’d be quite happy to leave them alone for the time being. I’ve tried one English word on four gyms. I’d be quite interested in counting how often two people actually do that within the lifetime of a cache entry.

You know what’s been annoying me ever since I asked you to untick the swimming pool?

You’ve done exactly what I asked you to do. Have a look at the request in your browser now. Does it say `Sauna, Pool`?

You might be looping through the checkboxes from the top of the page downwards. In which case I could spend the whole afternoon asking you to tick and untick them, and you’d be sending me `Pool` followed by `Sauna` every single time.

I think I owe you a swim.

---

You’ll find the gym directory among [my open-source projects](https://github.com/pH-7). If you fancy trying it, tell me under [the video on my YouTube channel](https://youtube.com/watch?v=8Sp-83c8wV4) which order your form sent the two amenities in. I’m particularly interested in what happened the second time.
