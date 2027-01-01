+++
title = "React, What Have You Done With My Two Coffees?"
slug = "react-foreach-two-coffees"
date = "2027-01-01T15:03:22+00:00"
draft = false
description = "Why does my React Native list stay empty when forEach visits both entries? A little interview question from my food diary."
summary = "Both coffees are in the console. I’ve stopped twice on the line that returns the text. Would you mind telling me why I can’t see either of them on my phone?"
tags = ["React Native", "JavaScript", "JSX", "code review", "technical interviews"]
priority = true
priority_topics = ["tech"]
original_title = "I Built Something Just for FUN… and It Changed Everything"
source_youtube = "https://www.youtube.com/watch?v=BVPp_fYi1oI"
+++

Had I put a pod in the coffee machine?

I was waiting for a bit of code to finish and had gone to make myself a coffee. If you [listen to me here](https://youtube.com/watch?v=BVPp_fYi1oI&t=495s), you can hear me trying to work it out.

I had.

A few minutes earlier, I’d been explaining how easy it is to get things muddled up during a technical interview, even when you’re an excellent developer. Apparently, all I need is a coffee machine. :-)

I was working on MealSnap, my food diary, at the time. Now, for the sake of my example, would you mind letting me have a second coffee a couple of hours later?

{{< figure src="/images/blog/second-cup-at-the-table.webp" alt="A blue and white Second Cup coffee cup beside my closed laptop in a café." title="My second cup of coffee" caption="It does say Second Cup. Would you mind telling me where I’ve put the first one? – Photo by Pierre-Henry" >}}

## Would you mind interviewing me for a minute?

I’ve put together a smaller example in JavaScript for you. I’ve left out the imports for `View` and `Text` from `react-native`. What would you see on your phone?

```jsx {linenos=false}
const drinks = [
  { id: 'a', name: 'Coffee', time: '08:15' },
  { id: 'b', name: 'Coffee', time: '10:30' }
]

function Diary() {
  return (
    <View>
      {drinks.forEach(drink => {
        console.log(drink.time)
        return <Text key={drink.id}>{drink.name} at {drink.time}</Text>
      })}
    </View>
  )
}
```

Each time React calls `Diary`, you see `08:15` and `10:30` in your console. You’ve put a breakpoint on the line with the `return`. You’ve stopped there twice. As far as you’re concerned, I’ve had my two coffees.

There isn’t a single coffee on my screen.

Have I managed to put white text on a white background?

Before I start playing with the colours, I’d like to see what I’ve actually given my `View`.

## Who did I give my coffee to?

Leave React out of it for a minute. Copy the `drinks` array into Node.js and let me print you a receipt.

```javascript {linenos=false}
function receipt(drink) {
  return drink.name + ' at ' + drink.time
}

console.log(receipt(drinks[0]))
console.log(drinks.forEach(receipt))
console.log(drinks.map(receipt))
```

```text {linenos=false}
Coffee at 08:15
undefined
[ 'Coffee at 08:15', 'Coffee at 10:30' ]
```

“But I’ve returned it. Look, it’s there!”

“Yes, Pierre-Henry. Who did you return it to?”

Ah! I gave it to `forEach`. It called my function, got the receipt, threw it away and very kindly called me again for the second coffee.

If you’re interviewing me, please let me get as far as that second line. You’ll learn a good deal more about how I debug something than you will if I happen to remember the word `map` straight away.

## I’ve changed it to map. Still no coffee!

```jsx {linenos=false}
{drinks.map(drink => {
  <Text key={drink.id}>{drink.name} at {drink.time}</Text>
})}
```

Have a look just after the arrow. I’ve removed the `return` as well. With the curly brackets after the arrow, my function now gets to the end without returning anything. This time I’ve given React an array containing `[undefined, undefined]`.

Here’s the version I’d keep.

```jsx {linenos=false}
{drinks.map(drink => (
  <Text key={drink.id}>{drink.name} at {drink.time}</Text>
))}
```

There you are. Coffee at 08:15 and coffee at 10:30.

By the way, I gave each entry its own ID. If I’d used `key={drink.name}`, I’d have had two children with the same key. I can assure you I’m quite capable of ordering the same thing twice.

## So why have I got forEach in my application?

If you [go back to the beginning of the recording](https://youtube.com/watch?v=BVPp_fYi1oI&t=125s), you’ll hear me talking about a developer I’d interviewed. I thought the person was excellent. I was trying to explain where I’d put the loop and I went looking through my own code for an example.

In the diary, I group the meals by day. I can have breakfast, lunch and dinner on the same day, so I want one heading for the three of them. Here’s a simplified version with the day already worked out for each entry.

```javascript {linenos=false}
function groupByDay(meals) {
  const days = new Map()

  meals.forEach(meal => {
    if (!days.has(meal.day)) days.set(meal.day, [])
    days.get(meal.day).push(meal)
  })

  return days
}
```

Where’s the `return` inside my `forEach` now? I haven’t got one. I’ve already put the meal where I want it by the time I get to the end of the callback. It’s the outer function that gives me back the groups.

Here’s the bit I’d try before going any further.

```javascript {linenos=false}
const sunday = drinks.map(drink => ({ ...drink, day: 'Sunday' }))
const diary = groupByDay(sunday)

console.log(diary.size)
console.log(diary.get('Sunday').length)
```

One Sunday. Two coffees. I can now use `map` to display the entries under Sunday’s heading. In MealSnap, I do that grouping inside a `useMemo`. If you’ve only got my two coffees, I’d quite happily let you do the calculation again. And if you put `drinks.forEach(receipt)` inside a `useMemo`, you’ll have gone to an awful lot of trouble to remember `undefined`. :-)

## Would you write me a test for the diary?

“I’d check that I can see two coffees.”

Lovely. I’ve just changed your component to display the first coffee twice. Does your test still pass?

Here’s what I’d check. I want to see **Coffee at 08:15** once and **Coffee at 10:30** once. I delete the first one. I can still see **Coffee at 10:30** and the 08:15 entry has disappeared.

Now, if you’d like to make it slightly more interesting, change both times to 08:15. I’ve just given you two identical labels. Suppose I tap Delete on entry `a`. Which coffee’s left?

Let’s try it with the original array. Just to be awkward, I’ve put `b` first.

```javascript {linenos=false}
const sameTime = [...drinks].reverse().map(drink => ({
  ...drink, time: '08:15'
}))

const remaining = sameTime.filter(drink => drink.id !== 'a')
console.log(remaining.map(drink => drink.id))
```

I get `[ 'b' ]`. If you’d removed the first row, you’d have kept `a`. The text on the screen would have been absolutely perfect. You’d have deleted the wrong coffee.

By the way, I did eventually get my coffee. If you’re having one yourself, [happy coffee time](https://youtube.com/watch?v=BVPp_fYi1oI&t=657s). :-)

It’s your turn to interview me. [Leave me a few lines of code under the recording](https://youtube.com/watch?v=BVPp_fYi1oI) and ask me what you’d see on the screen. Give me a chance to answer before you post the solution!
