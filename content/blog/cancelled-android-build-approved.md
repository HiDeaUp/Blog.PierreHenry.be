+++
title = "I Cancelled My Android Build. Would You Mind Telling Me Who Approved It?"
slug = "cancelled-android-build-approved"
date = "2027-01-01T13:27:53+00:00"
draft = false
description = "A TypeScript test of VibeBuilder’s simulator shows how a cancelled build can finish, pass review and still be in progress when you ask for its status."
summary = "I asked my little React Native project to cancel a build. It said yes. Four seconds later, I had a download URL. I was curious to see how far I could get with it."
tags = ["React Native", "TypeScript", "Expo", "software testing"]
priority = true
priority_topics = ["tech"]
original_title = "Part-4 Build a React Native App that Creates Vibe Coded Apps with AI"
source_youtube = "https://www.youtube.com/watch?v=rVoFXjyFSLE"
+++

Would you mind doing me a little favour? I’ve cancelled an Android build. Could you check whether it’s still running?

“It’s in progress, Pierre-Henry.”

Oh, fair enough. Give it another few seconds, would you?

“It’s still in progress.”

That’s funny. I’ve got the download URL. I’ve even managed to submit the application for review and get it approved.

By the way, I can tell you who approved it. I did. I gave `Math.random()` a little hand. :-)

## Which application are we talking about?

I was building a React Native application called VibeBuilder to allow you to create your own applications. Now, try explaining to somebody that you’re having a bit of a problem building the application that builds applications!

[About fifteen minutes into the recording](https://youtube.com/watch?v=rVoFXjyFSLE&t=906s), I’m selecting an Android build of VibeBuilder itself. I get as far as needing the Google service account file. I still have to generate the thing.

Meanwhile, how long do you think it would take me to get **your** application approved using the little simulator I’d written inside VibeBuilder?

Ten seconds from the time I submit it. I can even have it rejected for you in exactly the same amount of time.

I quite like having that facility when I’m developing an application. If you’re working on the screen explaining to somebody why their application was rejected, you’re hardly going to submit it to Google twenty-five times to get your wording right.

It was the reply I got when I asked to cancel the build that interested me.

{{< figure src="/images/blog/two-versions-of-the-same-lake.webp" alt="Sunlit trees reflected in the still water across the lake." title="I can see why you’d say they agree." caption="Try covering up the top half of my photograph. – Photo by Pierre-Henry" >}}

## Would you keep the object I gave you?

Here’s [the version of the TypeScript service I tested](https://github.com/LaunchInPublic/VibeBuilder/blob/a008324b978201f78e3aaec996f78838399cac6e/src/services/build/easBuildService.ts#L22-L53). I ran it on its own with a clock I could advance, stubbed out the pricing calculation and fixed the result of `Math.random()` at `0.5`. I didn’t need a Google account. Everything happened locally.

Would you keep the first object you get back? You’ll see why in a minute.

```typescript
const [build] = await service.startBuild(app, {
  platform: 'android',
  profile: 'production',
})
```

One second later, while the build was still pending, I called `await service.cancelBuild(build.id)`. I got `true` back.

I then asked the service for the status using the ID and compared its answer with what I had in my hand.

```text
Time     build.status    getBuildStatus(build.id)
0 s      pending         in-progress
1 s      pending         in-progress
2 s      in-progress     in-progress
5 s      completed       in-progress
```

I love the third line. Had I waited two seconds before doing my first check, I’d have been delighted. Both answers were exactly the same.

Mind you, [this is how I was looking up your build](https://github.com/LaunchInPublic/VibeBuilder/blob/a008324b978201f78e3aaec996f78838399cac6e/src/services/build/easBuildService.ts#L85-L89).

```typescript
async getBuildStatus(buildId: string): Promise<BuildStatus> {
  // In production, query EAS API for build status
  // For now, return mock status
  return 'in-progress';
}
```

You could have given me your telephone number as a string and I’d have told you I was busy building it.

## I still have your build

[My cancellation method](https://github.com/LaunchInPublic/VibeBuilder/blob/a008324b978201f78e3aaec996f78838399cac6e/src/services/build/easBuildService.ts#L266-L269) returns `true`. That’s the whole implementation. The two timers I’d set up when you started the build are still there. Both callbacks have a reference to the object I asked you to keep.

At five seconds, [the second callback](https://github.com/LaunchInPublic/VibeBuilder/blob/a008324b978201f78e3aaec996f78838399cac6e/src/services/build/easBuildService.ts#L59-L78) changed the status on that very object to `completed` and gave me a download URL.

Now, suppose I’d listened to the chap who told me it was still in progress. I’d still be waiting. Instead, I passed the object straight back to the service.

```typescript
const submission = await service.submitToStore(build)
```

[Have a look at the check I do before accepting it](https://github.com/LaunchInPublic/VibeBuilder/blob/a008324b978201f78e3aaec996f78838399cac6e/src/services/build/easBuildService.ts#L94-L98). I ask the object whether it’s completed. It is. Ten seconds later, [the simulated review](https://github.com/LaunchInPublic/VibeBuilder/blob/a008324b978201f78e3aaec996f78838399cac6e/src/services/build/easBuildService.ts#L120-L146) approved it. At that very same instant, `getBuildStatus(build.id)` was still returning `in-progress`.

I ran it again with `0.15`. Same cancellation, same completed build. This time the submission was rejected. With `0.05`, the build itself failed. Apparently, I was missing a signing certificate. I’d managed to diagnose that without looking at a single certificate!

## I’d like to cancel just one, please

If you’re pairing with me on this little project, would you start a second build while you’re at it? Make it an iOS one. Let’s give both builds every chance of succeeding and cancel the Android one while it’s pending.

I’d keep the scheduled work against each build ID in the simulator. When I accept your cancellation, I’d mark that build as cancelled, clear its timers and have each callback check the current state before changing it. I’d have the status lookup read the same record.

Then I’d advance the clock well past five seconds. Try submitting the Android build using **the object you kept right at the beginning**. I want that call to fail. I’d also like you to check that your iOS build finished. I could quite easily get the first half of your test to pass by cancelling everybody’s build!

On a real build server, I’d also want to know what happened between the time I pressed Cancel and the time my request reached it. If the build had already finished, I’d quite like you to tell me. I might even want that file.

---

Have a go at [the example from my recording](https://youtube.com/watch?v=rVoFXjyFSLE). There’s another little exercise for you. Start two Android builds for different applications with the clock stopped at exactly the same millisecond. Before you cancel either of them, print the two IDs.

Now, which one did you just cancel?
