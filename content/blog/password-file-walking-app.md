+++
title = "I Deleted password.ts. My Walking App Still Runs. Will It Build?"
slug = "password-file-walking-app"
date = "2027-01-01T19:34:24+00:00"
draft = false
description = "Delete one TypeScript file and try the same 300-metre walk twice. The JavaScript runs, but a fresh build exposes a dependency hidden inside Pick<User, 'id'>."
summary = "I’ve given you my membership number. I’ve even done the walking for you. What on earth would you like my password for?"
tags = ["TypeScript", "software design", "dependency inversion", "refactoring"]
priority = true
priority_topics = ["tech"]
original_title = "What Sets Exceptional Software Engineers Apart"
source_youtube = "https://www.youtube.com/watch?v=hgMBUS2tc5E"
+++

I’ve got 300 metres left to do. If I go across the bridge and come back again, do you reckon that’ll be enough?

“Which bridge, Pierre-Henry?”

Ah yes, sorry. This one.

{{< figure src="/images/blog/last-three-hundred-metres.webp" alt="Two lamps on an arched footbridge at night, with long reflections in the river." title="Do I have to go all the way across?" caption="I’m quite happy to go over to the other side. I’d like you to count the walk back as well, please. – Photo from Pierre-Henry’s personal collection" >}}

Now, suppose you and I are developing a little application to keep track of our walks. I’ve set myself a target of five kilometres a day. I’ve given you my membership number and you’ve very kindly offered to tell me how much further I’ve got to go.

While you’re waiting for me, would you mind doing me a little favour? Could you delete the file called `password.ts`?

“Yes, of course. Would you like me to delete the database as well?”

No, thank you. I’ve walked four kilometres seven hundred metres for those two little rows you’ve got in there. I’m rather attached to them. :-)

## I’ve been thinking about the example I gave you

[In one of my videos](https://youtube.com/watch?v=hgMBUS2tc5E&t=705s), I was explaining dependency inversion. I’d been talking about payment gateways and decided to give you another example. I had a user account and a class to take care of the password.

I then suggested we might like to [do away with passwords altogether](https://youtube.com/watch?v=hgMBUS2tc5E&t=748s). Let’s say we’ve decided to email you a one-time code instead. What do you do with all the bits and pieces in your user class that still refer to the password?

I’ve since been wondering how far down my application I’d have to go to find the last little reference to it.

Incidentally, if I asked you to remove passwords from one of my applications, I’d be absolutely delighted if you started by having a good look at how I log in. I’m going to give you a much smaller job here. You’ve already identified me. You’ve got my walks in front of you. Would you do a little subtraction for me?

Come to think of it, if you send me the JavaScript, I can do the calculation without that file. I’ll show you where I got caught when I went back for the TypeScript.

## I can see my membership number. Can you see my password?

If you fancy trying this with me, take an empty directory. I used TypeScript 5.3.3 and Node.js. Put the following three little files in it. I tried this in a terminal on my Mac with `tsc` on my path.

```ts
// password.ts
export type Password = { readonly encoded: string }
```

I’ve only put enough in there to give the password a type. We won’t be signing anybody in during our walk.

```ts
// user.ts
import type { Password } from './password'

export type User = {
  id: number
  password: Password
}
```

Now, here’s the bit I’d quite happily have approved in a pull request.

```ts
// walk.ts
import type { User } from './user'

type Walker = Pick<User, 'id'>
type Walk = { walkerId: number, metres: number }

export function metresLeft(who: Walker, walks: Walk[]) {
  const done = walks
    .filter(walk => walk.walkerId === who.id)
    .reduce((total, walk) => total + walk.metres, 0)

  return Math.max(0, 5000 - done)
}
```

I’ve even gone to the trouble of telling you which field I need from the user. You can give me an object with just an `id`. You don’t have to go to the bother of making up a password for me in your test.

From that directory, run this command.

```sh
tsc --strict --target es2022 --module commonjs --noEmitOnError --outDir out walk.ts
```

Have a look in `out`. You’ll find `walk.js`. Open it. You can look for `password` as long as you like. While you’re at it, would you do a little search for `user` as well?

It’s quite funny. I’ve given you three files to do my calculation. If you’re going to run it, you can leave two of them at home.

## You’ve done my last 300 metres for me!

Save this little test as `bridge.cjs` beside the three TypeScript files. I’ve deliberately written it in JavaScript. You’ll see why when I take one of the files away.

```js
const assert = require('node:assert/strict')
const { metresLeft } = require('./out/walk.js')

const me = { id: 7 }
const walks = [
  { walkerId: 7, metres: 3200 },
  { walkerId: 12, metres: 300 },
  { walkerId: 7, metres: 1500 }
]

assert.equal(metresLeft(me, walks), 300)
walks.push({ walkerId: 7, metres: 160 })
assert.equal(metresLeft(me, walks), 140)
walks.push({ walkerId: 7, metres: 160 })
assert.equal(metresLeft(me, walks), 0)
console.log('You can stop walking, Pierre-Henry!')
```

Run `node bridge.cjs`.

By the way, I’ve made up the distances. I’ve absolutely no idea how far across that bridge I’d get after 160 metres.

Did you notice the little walk I slipped in between my two walks? That’s yours. I’ve been ever so considerate. You arrived before me, walked 300 metres and waited for me. If I forget to check the membership number, we can go straight off for a coffee. I’ve done my five kilometres without even putting my foot on the bridge.

Now, about that file I asked you to delete…

Move **your copy of `password.ts`** out of that directory. Run `node bridge.cjs` again.

“Pierre-Henry, you can stop walking!”

Lovely. Leave that file where it is. Open another terminal in the same directory and change the name of the output directory in my command.

```sh
tsc --strict --target es2022 --module commonjs --noEmitOnError --outDir fresh walk.ts
```

On my machine I get this.

```text
user.ts(2,31): error TS2307: Cannot find module './password' or its corresponding type declarations.
```

## Sorry, which file did I ask you to compile?

Scroll back up a little bit. I gave you one filename at the end of that command. `walk.ts`.

Now have a look at the filename in the error message. `user.ts`.

To find out what I meant by `Pick<User, 'id'>`, the compiler went to have a look at `User`. At the top of that file, there’s a little note from me asking it to go and have a look at `Password`. You’ve taken it away.

The JavaScript you ran a minute ago had already been produced. Both of my `import type` lines had disappeared in the process. You could have sent me `walk.js` by email, deleted the three TypeScript files and gone on holiday. I’d have been quite happy going for my little walk every evening until the day I wanted to change my five kilometres to six.

“Hang on a minute. Why don’t you just take the password out of `User`? You’ve decided to get rid of it anyway.”

I’m delighted you asked me that. Please do. Take out the import and the `password` property. Try the second command again. It works beautifully.

And if you’re happy for your walk to depend on the definition of a user account, you can stop here.

## I’d quite like to lend you my walk

Suppose you tell me you’ve got a lovely little application of your own. You’re organising a walk for a few friends. You give everybody a number when they arrive. You’d like to borrow my calculation. Would I mind sending you the source code?

With the greatest of pleasure. I send you `walk.ts`.

Half a minute later I get a little message from you asking me if I wouldn’t mind sending you `user.ts` as well.

You’ve written a 7 on a little piece of paper, pinned it to my T-shirt and I’m busy sending you the definition of a user account. You must be wondering what on earth I get up to on my walks!

For your little outing I’d be inclined to take the first two lines of `walk.ts` and replace them with this one.

```ts
type Walker = { readonly id: number }
```

Put a copy of that amended `walk.ts` and `bridge.cjs` in an empty directory. Run the very first command again and then `node bridge.cjs`. That’s all I’d send you.

Do you know what I particularly like about doing it this way? Back in my application, I can still pass my existing user to `metresLeft`. If you hand me your little number 7, I can give you the same answer. I’ve let the calculation tell us what it needs.

I wanted you to be able to see [the dependency I was talking about in the recording](https://youtube.com/watch?v=hgMBUS2tc5E&t=769s) by trying to lend you a file. If you’d prefer to pass me the number itself, I’m quite happy with that as well.

Incidentally, I’d keep the little test with the two files if I were distributing the calculation on its own. You could quite innocently put my `Pick` back in tomorrow morning. Our two applications would compile, all three distances would be correct and the next person to borrow my file would be on the phone again, asking for the second one.

There’s one little change I’d still ask you to make before you send me your version. Put 50 metres against my name for the return journey. Leave your own 300 metres in there.

How much further have I got to walk? Would you mind changing that last assertion for me as well?

```js
assert.equal(metresLeft(me, walks), 90)
```

There’s a little detail I rather like about those 90 metres. When I’d done 160 metres on the way back, you’d have got the right answer even if you’d counted your own walk. Zero. I’d already gone over my target. With the shorter walk back, your 300 metres would be ever so welcome again.

If you’ve already untied your shoelaces, leave them. I’ve just realised I only have to go another 45 metres down the road and turn round.

You’ll still be here when I come back, won’t you?

---

Pick a function in [one of my open-source projects](https://github.com/pH-7) that you’d like to borrow and try compiling it in an empty directory. [Leave me a comment under the video](https://youtube.com/watch?v=hgMBUS2tc5E) with the name of the first file you had to ask me for. I’m particularly curious to know how far away it was from the one I sent you.
