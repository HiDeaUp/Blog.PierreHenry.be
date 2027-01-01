+++
title = "Why Am I Looking for a PHP Version Number in the Birthday Module?"
slug = "kernel-version-commit-birthday"
date = "2027-01-01T12:36:49+00:00"
draft = false
description = "A pH7Builder commit mentions the kernel. Its diff takes me to a birthday controller. Four Git commands and a PHP check explain the two version numbers."
summary = "The installer says 18.2.0. My kernel says 18.1.0. I’ve found the commit that mentions the kernel. I’ll let you guess who wrote it."
tags = ["PHP", "Git", "open source", "code review", "pH7Builder"]
priority = true
priority_topics = ["tech"]
original_title = "This App Will Replace Half Your Workflow as a Software Engineer"
source_youtube = "https://www.youtube.com/watch?v=YuWQQwAcH00"
+++

Would you mind having a look at a commit for me? It’s on [pH7Builder](https://github.com/pH7Software/pH7-Social-Dating-CMS), a piece of software I started writing years ago.

Here’s what the developer put in the commit message.

```text {linenos=false}
Restore Version constants in Kernel to avoid hardcoded metadata
```

Which file would you open?

I’d have gone straight into `Kernel.class.php`. If you’d said `Version.class.php`, I’d have been quite happy with that as well.

Any particular reason why neither of us thought of checking what happens on your birthday?

## Who on earth committed that?

Well, I did.

Actually, I’d quite like you to have a look at [the commit](https://github.com/pH7Software/pH7-Social-Dating-CMS/commit/6e68c77417908e41ab199cce6b753ea6c054a3a3) before reading any further. If you’ve already got the repository on your machine, try this from the root of the project.

```sh {linenos=false}
git show --stat 6e68c7741
```

I’ve got the installation wizard, the birthday module and the comments module. Where’s my kernel?

{{< figure src="/images/blog/sign-above-the-entrance.webp" alt="A wooden entrance with a Fernery sign above it and ferns growing just inside." title="The sign above the entrance to the fernery" caption="At least here I found what was written above the door. – Photo by Pierre-Henry" >}}

There’s a bit in [my recording at 21:10](https://youtube.com/watch?v=YuWQQwAcH00&t=1270s) where I’m looking at a modification in Codex. I stop for a little while because I don’t particularly fancy having the software version hardcoded in the kernel. I want to keep that information in one place. [A few minutes later](https://youtube.com/watch?v=YuWQQwAcH00&t=1448s), I’m back looking for that version information again.

I started working on pH7Builder years ago. In the recording, I mention how busy I was with my data science studies. I had other projects I wanted to finish and, to be quite honest with you, I didn’t have the same enthusiasm for maintaining pH7Builder as I’d had at the beginning. I still wanted to look after it. Hence my little session with Codex.

I thought I’d go back through the history and have a look. I can tell you what I asked for in the recording. I can show you what I committed. I couldn’t tell you from that diff who typed each line, or what I’d already staged before I started recording.

## Which version of my own software am I installing?

I took four PHP files out of Git and loaded them in a separate directory. I wanted to ask the installation wizard and the kernel exactly the same question.

The [installer’s controller](https://github.com/pH7Software/pH7-Social-Dating-CMS/blob/6e68c77417908e41ab199cce6b753ea6c054a3a3/_install/library/Controller.class.php#L32-L37) says:

```php {linenos=false}
public const SOFTWARE_VERSION = '18.2.0';
```

And [the kernel](https://github.com/pH7Software/pH7-Social-Dating-CMS/blob/6e68c77417908e41ab199cce6b753ea6c054a3a3/_protected/framework/Core/Kernel.class.php#L40-L44)?

```php {linenos=false}
const SOFTWARE_VERSION = Version::KERNEL_VERSION;
```

Ah, lovely. That’s what I wanted. I can go and change the version in [one place](https://github.com/pH7Software/pH7-Social-Dating-CMS/blob/6e68c77417908e41ab199cce6b753ea6c054a3a3/_protected/framework/Security/Version.class.php#L54) and the kernel will pick it up.

Would you do me a little favour, though? Go back one commit and have a look at that particular line in the kernel.

```sh {linenos=false}
git diff 6e68c7741^ 6e68c7741 -- \
  _protected/framework/Core/Kernel.class.php \
  _protected/framework/Security/Version.class.php
```

Nothing.

It was already doing it.

I ran the same little PHP check three times. Here’s what the two `SOFTWARE_VERSION` constants gave me.

| Code I loaded | Installer | Kernel |
| --- | --- | --- |
| Parent of `6e68c7741` | 18.1.0 | 18.1.0 |
| `6e68c7741` | 18.2.0 | 18.1.0 |
| [The later version bump](https://github.com/pH7Software/pH7-Social-Dating-CMS/commit/00f0c8d63c8121a0f9301dff744482a83e1448b6) | 18.2.0 | 18.2.0 |

You can reproduce the middle line in a temporary directory. Run this from the root of your clone. It’ll leave your working files alone.

```sh {linenos=false}
(
  set -e
  tmp=$(mktemp -d)
  git archive 6e68c7741 -- \
    _install/library/Controllable.class.php \
    _install/library/Controller.class.php \
    _protected/framework/Security/Version.class.php \
    _protected/framework/Core/Kernel.class.php > "$tmp/files.tar"
  cd "$tmp"
  tar -xf files.tar
  php -n <<'PHP'
<?php
define('PH7', true);
require '_install/library/Controllable.class.php';
require '_install/library/Controller.class.php';
require '_protected/framework/Security/Version.class.php';
require '_protected/framework/Core/Kernel.class.php';
printf("Installer %s, Kernel %s\n", PH7\Controller::SOFTWARE_VERSION, PH7\Framework\Core\Kernel::SOFTWARE_VERSION);
PHP
)
```

For the other two rows, change the revision after `git archive` to `6e68c7741^` and `00f0c8d63`, respectively.

By the way, I’m reading the constants in three snapshots of the source code. I’ve no idea from that little exercise whether anybody actually installed a package with those two different numbers.

## Would you revert it?

Imagine I ask you to put the installer back to 18.1.0 on that particular revision. I’ll even give you the commit to revert. How nice of me!

Have a look at the other two files first. You’ll be undoing a change to the birthday controller and renaming `CommentAjax` back to `Comment` as well.

I’d have been quite annoyed with you if you’d touched my comments module. And I’m the one who gave you the commit number.

Here’s the command I wish I’d run before starting to read the birthday controller.

```sh {linenos=false}
git log -1 --oneline 6e68c7741 -- _protected/framework/Core/Kernel.class.php
```

I got `dbd7ac608`. I was looking for a change I thought I’d made in April 2026. Git had taken me all the way back to 2022.

I quite like asking Codex to review what it’s just done. You can hear me doing it in the recording. Next time, before asking it whether the change is correct, I’d be inclined to ask it to show me the line it changed.
I think I’d have had a fairly hard time showing you that particular line myself.

Would you have a go at writing the subject of that commit now? I’ve just spent an entire article explaining it to you and I’m still trying to fit your birthday into the same sentence as my installer.

---

Have a look at the [three files in my commit](https://github.com/pH7Software/pH7-Social-Dating-CMS/commit/6e68c77417908e41ab199cce6b753ea6c054a3a3). Which change would you put in a commit of its own first? Leave me your three subjects under [the recording](https://youtube.com/watch?v=YuWQQwAcH00). I’ll be quite interested to see which one you give to the birthday controller!
