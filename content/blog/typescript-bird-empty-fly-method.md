+++
title = "My Parrot Passed the TypeScript Check. It’s Still in the Wrong Tree."
slug = "typescript-bird-empty-fly-method"
date = "2027-01-01T02:08:04+00:00"
draft = false
description = "Why does TypeScript accept an empty fly() method? Try a kiwi, a parrot and two trees to see what implements checks and what your test needs to catch."
summary = "I came back after saying goodbye to correct one word in my video. I’ve since found a slightly more embarrassing problem with my bird."
tags = ["TypeScript", "JavaScript", "interface segregation", "software testing", "SOLID"]
priority = true
priority_topics = ["tech"]
original_title = "SHIPPING CLEAN JAVASCRIPT CODE LIKE A PRO ENGINEER | REAL WORLD PRACTICES"
source_youtube = "https://www.youtube.com/watch?v=u5cZnkfQDUs"
+++

I’d finished explaining to you how to write clean code. I’d even said goodbye.

And then I came back.

I’d put `extends` where I meant to put `implements`. My IDE had been kind enough to underline it in red for me, and I’d spent part of the video wondering what on earth was wrong with my IDE.

Anyway, I’ve been thinking about the bird I used in that little example. I’d quite like to make another correction. In the video I used a parrot. Let me give it somewhere to go.

{{< figure src="/images/blog/giant-sparrow.webp" alt="Close-up of a giant sparrow sculpture, with trees and balconies behind it." title="I took this photograph and I can tell you exactly how far this one flew." caption="I took this photograph and I can tell you exactly how far this one flew. – Photo by Pierre-Henry" >}}

## I’ve found a job for my parrot

Let’s say you’re writing a little game. You’ve drawn a tree on the left of the screen and another one on the right. I click on the second tree and my parrot flies over to it.

I’m writing TypeScript. Here’s what I’d like you to give me for the moment.

```ts
interface Bird {
  fly(): void
}

class Parrot implements Bird {
  fly() {
    console.log("Off I go!")
  }
}
```

You come along and add a kiwi to my game. Mind you, I should have thought of that one myself!

```ts
class Kiwi implements Bird {
  fly() {}
}
```

Beautiful. The red line’s gone.

I click on the tree. My kiwi’s still looking at me.

Now, you might tell me, “Pierre-Henry, what on earth did you expect a kiwi to do?”

Well, actually, I’d be quite curious to know why on earth I’ve given you the possibility of clicking on that tree in the first place.

## I can even tell you it didn’t work

Have a look at this little variation. You can paste it underneath the two classes.

```ts
const kiwi = {
  fly() { return false }
}

const bird: Bird = kiwi
const result = bird.fly()
console.log(result)
```

What’s the type of `result` if you put your mouse over it? And what do you get in your console?

I find this quite amusing. TypeScript gives me `void`. I run the code and I get `false`.

Suppose you’ve been kind enough to tell me that you couldn’t fly to the other tree. Try writing `if (result === false)` just below my little example. You’ll get a red line for trying to check the very answer you’ve just seen in your console!

TypeScript allows a function that returns a value to be used where a function returning `void` is expected. You’ve probably taken advantage of this yourself. Have you ever written `names.forEach(name => selected.push(name))`? `push` returns the new length of the array. How often have you wanted `forEach` to do anything with that number?

## Where would you put the second tree?

Go back to my very first interface. I’ve asked you to fly. Would you mind telling me where I asked you to go?

I’ve managed to leave the other tree out of the whole discussion.

Let me start again with the bit of code I need when you click. Try this in a fresh file.

```ts
interface Flyer {
  flyTo(tree: string): void
}

class Parrot implements Flyer {
  perch = "apple tree"

  flyTo(tree: string) {
    this.perch = tree
  }
}

class Kiwi {
  walk() {}
}

function onTreeClick(flyer: Flyer, tree: string) {
  flyer.flyTo(tree)
}

const parrot = new Parrot()
onTreeClick(parrot, "pear tree")
console.log(parrot.perch) // pear tree

// onTreeClick(new Kiwi(), "pear tree")
```

Uncomment the last line. There’s my little red line again. This time I’m delighted to see it. I can see exactly where I’ve asked the kiwi to fly.

Now, do me a favour. Delete `this.perch = tree` and run the example again.

Ah! We’re back on the apple tree. Everything compiles beautifully. I’ve even managed to put the empty method back in, this time on a bird that can fly.

Put this just after the call to `onTreeClick`. I’d like to know, before I go and draw the parrot, which tree to draw it in.

```ts
if (parrot.perch !== "pear tree") {
  throw new Error("I’m still waiting for you in the pear tree!")
}
```

By the way, if you’re wondering why I’m still talking to you after I’ve said goodbye, I’ve just had another look at my kiwi.

I’ve given it an empty `walk()` method.

---

Have a go at making the kiwi walk from the foot of the apple tree to the foot of the pear tree. Which part of my example would you reuse?

If you send me your version, leave the two calls to the game in it. I’d love to see what happens when I click on the tree and then on the ground underneath it. You’ll find me on [GitHub](https://github.com/pH-7).
