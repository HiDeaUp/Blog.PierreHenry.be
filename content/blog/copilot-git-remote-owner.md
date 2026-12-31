+++
title = "I Gave GitHub Copilot the Wrong Git Remote. It Looked Perfect to Me"
slug = "copilot-git-remote-owner"
date = "2026-12-30T19:17:52+00:00"
draft = false
description = "I gave Copilot the wrong Git remote while splitting a language app. Try the same mistake in two local repositories and see what Git can actually tell you."
summary = "I was about to make a coffee when I recognised my own GitHub username in the script. I’d created the API repository under the organisation."
tags = ["Git", "GitHub Copilot", "software engineering", "code review", "API"]
priority = true
priority_topics = ["tech"]
original_title = "Building a language learning app the RIGHT WAY (using AI ONLY)"
source_youtube = "https://www.youtube.com/watch?v=xsFPNRuSMgM"
+++

I was going to make myself a coffee. I’d got as far as asking you what you’d like me to build in the next video. And while I was saying goodbye, I thought, oh, actually, I’d quite like to show you what GitHub Copilot’s just done.

I’m pleased I did. Otherwise, I’d have finished the session telling you how important it is to be precise when you give Copilot your instructions. You’d have missed the lovely example I gave you of how precisely I can get it wrong!

I was working on a language learning application. At one stage I was going through the code in VS Code trying to find out where on earth we were using the API. By the end of the session I’d created a separate repository for the API on GitHub. So I asked Copilot if we could split the project in two.

I even gave it the Git remote for the new repository. How nice of me.

{{< figure src="/images/blog/coffee-before-pushing.webp" alt="A black mug on a café counter." title="I was on my way to make a coffee. Hang on a minute. Why is my name in there?" caption="I was on my way to make a coffee. Hang on a minute. Why is my name in there? – Photo by Pierre-Henry" >}}

## I recognised my own username

Copilot had written a little Bash script to separate the backend from the mobile app. I thought it was quite clever, actually. It already had the Git remote for the mobile project. And where was it going to get the one for the API?

From me. And I was sitting there reading my own answer.

I was going through the script with you and there was my GitHub username, pH-7. Perfectly familiar to me. Except I’d created the repository under the organisation.

You can have a look at a much smaller example. I’ll call the application `vocabulary` and the organisation `example-school` so you can see the bit I’m interested in.

Which of these two lines would you query in a code review?

```text
pH-7/vocabulary-api
example-school/vocabulary-api
```

A little bit unfair of me to ask you, isn’t it? I haven’t told you where I created the repository.

And yet I could give you the complete Bash script, let you spend half an hour going through it and you’d still have exactly the same problem. You could explain to me, line by line, what the script would do with the first address. I’d be quite interested to hear your explanation. But at some stage one of us is going to have to go back to GitHub and have a look at the repository I actually created.

## Shall we try it without splitting anything?

If you’ve got a terminal open, you can reproduce the interesting bit of my mistake in a couple of minutes. You don’t even need a GitHub account.

Run this in a new, empty temporary directory, with Git installed. These are fictitious addresses. We’re going to ask Git to print them.

```sh
git init mobile
git init api
git -C mobile remote add origin https://example.org/example-school/vocabulary.git
git -C api remote add origin https://example.org/pH-7/vocabulary-api.git
```

Now, you’re working on the API. You’d like to know where you’ve configured Git to push to.

```sh
git -C api remote get-url --push --all origin
```

You should see this.

```text
https://example.org/pH-7/vocabulary-api.git
```

The command ran successfully. There’s even a lovely little `api` at the end. And I’ve just told you that, in my example, the repository belongs to `example-school`.

I find it quite handy to leave the two directories where they are and ask Git the very same question about the mobile application.

```sh
git -C mobile remote get-url --push --all origin
```

Do you see why I quite like having the name of the directory in the command? I can send you those two lines, you can run them from the parent directory and we can have a look at the results together. We don’t have to spend the first five minutes of the conversation finding out which directory you were in when you typed `git remote -v`.

There’s another little trap here, by the way. You might be quite happy seeing two different owners. You’ve forked the mobile application under your own name and you’re working directly on the organisation’s API. Beautiful. Now imagine you’d written a test checking that the two owners had to be identical.

You’d be asking the developer to change a perfectly good configuration to satisfy your test.

## Where did you get the second address from?

Suppose I’m sitting next to you. I ask you to check the address in the script and you open my prompt. You copy the address from there, compare the two and tell me they match.

I agree with you a hundred per cent. We’ve established that Copilot can copy and paste my mistake.

In a real project, I’d love you to open the API repository from the organisation’s list of repositories. Click on **Code**, select the address you’d normally use to clone it and put that beside the one we’ve just printed. If you’re using SSH you’ll have a slightly different looking address from my HTTPS example. Read the owner and the repository name out to me.

Now we’ve got something to discuss.

Back in the temporary directory, let’s give the API the address we agreed on and ask Git again.

```sh
git -C api remote set-url origin https://example.org/example-school/vocabulary-api.git
git -C api remote get-url --push --all origin
```

This time you should see `https://example.org/example-school/vocabulary-api.git`. And you can check the mobile directory again. Did its destination change?

All we’ve read here is the local configuration. Git hasn’t contacted either address. In our example I told you who owns the repository. In the real project I had to go and look it up.

You haven’t had to move a single file between the two directories to find out you’d been given the wrong address.

## What I’d ask Copilot to show me first

I was quite enthusiastic at the end of the recording about how easy it is to explain what you want when you know precisely what needs to be done.

You know what? I’d been extremely precise. You could have copied my instructions down to the last character and you’d have ended up with the wrong GitHub username.

So if we did that part of the recording again, this is what I’d ask for while I went to make my coffee.

> Show me the directory you’ll run each Git command in, the destination of each project and where you got each address from. Leave the files where they are for the time being.

If, next to the API, I saw “Pierre gave me this one”, I’d be quite keen to go and check up on Pierre.

---

Pick a repository on [my GitHub profile](https://github.com/pH-7). If I asked you to set up a second repository for it, what would you ask me before starting? If you enjoy these little code reviews, I’ve got a few more for you in [my JavaScript book](https://github.com/pH-7/GoodJsCode).
