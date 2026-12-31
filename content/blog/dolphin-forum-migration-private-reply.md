+++
title = "You’ve Moved My Forum. Why Does My PHP Fix Link to a Chocolate Cake?"
slug = "dolphin-forum-migration-private-reply"
date = "2026-12-31T06:42:00+00:00"
draft = false
description = "Before replacing a forum, test an old link with two accounts. A look at BoonEx Dolphin’s SQL shows how easily a private reply can end up in the wrong hands."
summary = "You’ve moved all my forum posts. Lovely! Would you mind opening the link I sent you yesterday? Oh, and could you log out first?"
tags = ["PHP", "SQL", "BoonEx Dolphin", "data migration", "software architecture"]
priority = true
priority_topics = ["tech"]
original_title = "À propos de Dolphin… Qu’est-ce vraiment cette bête du Web ?"
+++

I’ve just come across an old draft of mine on 01Script. I was spending quite a bit of time working with Dolphin, a PHP application you could use to build your own community website.

I’d devoted a whole paragraph to explaining how you used to be able to install the forum separately. I even went to the trouble of telling you what the forum used to be called. Orca. And the webcam chat? That came with Ray.

There’s a little question I’d quite like to ask the chap who wrote that article.

Pierre-Henry, how do I get my forum back out?

Oh, I know how to install another one, thank you very much. I’d quite like to keep the conversation we had in this one yesterday.

{{< figure src="/images/blog/stone-on-timber.webp" alt="A large oval stone balanced on a weathered timber beam by the water." title="Would you mind taking the piece of wood out? I’d like to keep the stone where it is." caption="Would you mind taking the piece of wood out? I’d like to keep the stone where it is. – Photo by Pierre-Henry" >}}

## I went looking for Orca

If you open the [configuration file for Dolphin’s forum](https://github.com/boonex/dolphin.pro/blob/9f403c67c005828ff74c9490d86bf00ec3aafcbb/modules/boonex/forum/install/config.php), you’ll come across `BxOrca`. Ah, there you are!

A little further down, you’ll find something quite amusing.

```php
'dependencies' => array(),
```

The forum module, version 1.4.2, lists Dolphin 7.4.2 as compatible. It declares no other module dependencies. Fair enough. What I’d like to know, though, is who depends on the forum.

Well, I do, for a start. I’ve just sent you an email with a link to my reply.

Have a look at [line 31 of the uninstall script](https://github.com/boonex/dolphin.pro/blob/9f403c67c005828ff74c9490d86bf00ec3aafcbb/modules/boonex/forum/install/sql/uninstall.sql#L31). Among the tables it drops are `bx_forum_topic`, `bx_forum_post` and `bx_forum_attachments`. That last one tells me which attachment goes with which post. I’d quite like to have that information when I move the files, wouldn’t you?

## Who did you ask to try the new forum?

Suppose I’ve written a little PHP script and I can’t get it to work. I ask you for help in a private forum. You reply, attach your corrected file and explain what I did wrong.

A few minutes later, I try it. Brilliant! It works. I click on the link to your reply, copy the address and email it to myself. Yes, I do have a very sophisticated way of organising my bookmarks.

Now, if I were going to move that forum, I’d be quite tempted to take the number of posts I had before the migration, count them again afterwards and ask you to have a quick look around.

You’re an administrator. So am I. Between the two of us, how on earth are we going to notice that everybody else can read my private question?

Here’s how I’d find a candidate on a local copy of the old database. I’ve taken the column names from [Dolphin’s installation SQL](https://github.com/boonex/dolphin.pro/blob/9f403c67c005828ff74c9490d86bf00ec3aafcbb/modules/boonex/forum/install/sql/install.sql). I’m only interested in the identifiers at this stage.

```sql
SELECT p.post_id, p.topic_id, a.att_hash
FROM bx_forum_post AS p
JOIN bx_forum AS f ON f.forum_id = p.forum_id
JOIN bx_forum_topic AS t ON t.topic_id = p.topic_id
                         AND t.forum_id = f.forum_id
JOIN bx_forum_attachments AS a ON a.post_id = p.post_id
WHERE f.forum_type = 'private'
  AND t.topic_hidden = 0
  AND p.hidden = 0
ORDER BY p.post_id, a.att_hash
LIMIT 1;
```

Let’s say I get post 42. I’ll use the actual link I saved in my email. I’ll also copy the download link for the attachment. Try opening that second one in a fresh browser profile. I can see that you’ve removed the download button. I’ve still got the address, though.

## I’ve just found another number 42

Imagine you’ve already got a forum on the new site. Somebody’s posted a recipe for a chocolate cake. Have a wild guess which number the database gave it.

If you redirect my old link to post 42 on the new site, I get a perfectly good page. I can even download the recipe. Your link checker is delighted.

I’m still having a bit of trouble with my PHP script.

I’d keep a little table during the import. One row might say that post 42 from the old Dolphin forum became post 817 on the new one. For the attachment I’d keep the old `att_hash` alongside the new file identifier. The same reply can have several attachments. Which one did I send you?

Then I’d go back to my email.

1. As an ordinary member who had access yesterday, can I follow the old link straight to your reply, halfway down the discussion? Can I open the corrected file and compare its contents with the original?
2. As a member who’s never had access to that forum, can I read any of the reply or download the file? Both addresses should keep the contents private.
3. Now take my first account out of the private group. I’ve still got the email. Can I download a fresh copy of your file? I’d expect to lose access to both the reply and the download.

I’d try all three on the old installation first. If I can already download the private file with my second account, I’ve just found something I’d be very sorry to reproduce on the new site.

By the way, I’d also go back and check on the chocolate cake. The person who put the recipe there has probably sent a few emails as well.

---

If you’ve got an old community website, have a look through your sent emails for a link to a reply you wrote a few years ago. Where does it take you today? I’d love to hear what you found. You can also [read what I wrote in French when I revisited that old draft](https://pierrewriter.com/2026/12/01/dolphin-2026-independance-numerique/).
