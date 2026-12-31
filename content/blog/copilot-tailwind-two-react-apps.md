+++
title = "I Was Sure I’d Asked Copilot for Tailwind. Which React App Was I In?"
slug = "copilot-tailwind-two-react-apps"
date = "2026-12-29T22:17:48+00:00"
draft = false
description = "I had a QR scanner and a health form open in VS Code. Compare both package.json files and see why I went back to my original prompt."
summary = "Both projects used React and Vite. The name in package.json tells me which app I’m in. To find out what I’d asked Copilot to build, I had to read my own instructions again."
tags = ["React", "GitHub Copilot", "Tailwind CSS", "TypeScript", "software engineering"]
priority = true
priority_topics = ["tech"]
original_title = "Building a Fitness Health Onboarding React App"
source_youtube = "https://www.youtube.com/watch?v=ef3ESlKWPtE"
+++

I couldn’t find Tailwind CSS. I was quite convinced I’d asked GitHub Copilot to use it, actually.

So I did a search. Nothing. I checked the spelling. I did another search.

I was recording my screen at the time. If you’ve ever done a screencast, you’ll know how much fun it is to explain to somebody where something is, while going through all your folders trying to find the damn thing yourself.

I even asked the people watching to let me know in the comments if they’d seen where I’d asked for Tailwind. I was pretty sure I’d seen it somewhere.

And then I came across the bit about the QR code.

Ah, OK. Hang on a second. Which application am I in?

## I’d quite happily told Copilot to carry on

I’d developed a little REST API in NestJS to search for gym facilities. I wanted to carry on working on the same project and build a health onboarding form in React. I started the conversation with Copilot in VS Code, gave it the folder where I wanted the application, and off it went. It opened the new workspace. I could carry on from there. I found that absolutely brilliant.

In the meantime, I was also working on a little progressive web app to check in at the gym with a QR code.

So, there’s the search API, the form you fill in and the application you check in with. Three separate projects.

At one point, I interrupted Copilot. I asked it to carry on from where it had stopped, and, quite helpfully, I told it where I thought that was. I mentioned the QR code test page.

You know what’s quite funny? I was wondering whether Copilot would remember where it had got up to. It didn’t occur to me to ask myself the same question.

{{< figure src="/images/blog/two-lit-pillars.webp" alt="Two stone pillars lit with different coloured waves at dusk." title="I’ve opened both projects. Now, which one did I ask you to put Tailwind in?" caption="I’ve opened both projects. Now, which one did I ask you to put Tailwind in? – Photo by Pierre-Henry" >}}

I had the word *fitness* in mind. Perfectly good context for you and me to have a conversation about what I’m building. Now, which of the three directories would you like me to run Yarn in?

## Have a look at the two files

I’ve put both applications on GitHub. If you fancy having a look, open these two files in separate tabs.

* [The health onboarding form’s package.json](https://github.com/FitnessPie/gym-onboarding-web-app/blob/main/package.json)
* [The gym check-in app’s package.json](https://github.com/FitnessPie/gym-facility-checkin-app/blob/main/package.json)

Search for `"react"`. You’ll find it in both. So much for my recollection that it was the React application!

Now search for `tailwindcss`. You’ll find it in the onboarding form. Have a look for `@zxing/library` and you’ll find it in the check-in application. That’s the one that scans the QR code.

Now scroll right back up to the first property in each file, `name`. One says `fp-health-onboarding`. The other one says `facility-checkin-pwa`. I went through all those folders and there was the answer, right at the top of the file.

If you’ve got either project checked out, open a terminal in the directory where you think the form is and try this.

```sh
node -p "require('./package.json').name"
```

I quite like doing this from the terminal I’m about to use to start the application. Have a look at the tab you’ve got open in your editor as well. Are you looking at the same project in both places?

Try it in the other directory. The command hasn’t changed. The answer has.

Mind you, these are the files you can look at today. If you see Tailwind in there, can you tell me whether I’d asked Copilot to use it when I started recording? Or whether it was added afterwards?

You can’t. And that was actually what I was trying to remember. I ended up going back to the original instructions I’d copied and pasted.

## What exactly am I asking you to check?

There are three questions I’d ask quite differently now.

**Did I ask for Tailwind?** I’d go back to what I’d written for that particular application. I’d be very interested to see the actual sentence. I can waste an awful lot of time looking for a requirement I was quite convinced I’d written down.

**Have I got Tailwind in this project?** I’d start with the name of the package and its dependencies. If you tell me you’ve found it, give me the path to the file as well, please. I’ve got two files called `package.json` open in front of me.

**Is it doing anything on this particular page?** Well, show me the page! Pick one of the elements I can see in the browser, show me where it gets its styling from and let’s change something I can recognise. If I’m still looking at the same thing afterwards, I’ve got a very different question for you.

I quite like using Copilot as a tutor. I’ve worked with NestJS for quite some time and there are still plenty of things I don’t know. Sometimes I’ll ask it to explain something in the project, go through the explanation and have a look at the code at the same time. I love doing that.

So, if you’ve got a couple of projects open, here’s something you can try in Ask mode before you let it change anything.

> Which application have I got open? Show me the package name, the file you’ve read it from and the line that tells you how to start it.

Have a look at the answer. Would you be happy for it to carry on?

Funnily enough, at the end of all this, I wanted to use Yarn across the projects for consistency. The more alike I make my projects, the more useful that first line of each `package.json` becomes.

If you’ve read [my JavaScript guide](https://github.com/pH-7/GoodJsCode), here’s a little exercise to try on [the onboarding form](https://github.com/FitnessPie/gym-onboarding-web-app). Pick a component, hide the implementation and tell me what you think it does. When you open it up, which name would you change?
