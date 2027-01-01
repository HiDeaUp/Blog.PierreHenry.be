+++
title = "I Asked You to Remove Dolphin’s Forum. Where’s My PDF?"
slug = "dolphin-groups-forum-missing-pdf"
date = "2027-01-01T10:35:05+00:00"
draft = false
description = "A hiking group’s PDF takes us from a Dolphin SQL query to Orca’s attachment directory. Try this download and export test before replacing the forum."
summary = "I’ve found your message, the name of the file and even the time you uploaded it. Would you mind telling me where we’re meeting on Sunday?"
tags = ["BoonEx Dolphin", "Orca", "PHP", "SQL", "data migration"]
priority = true
priority_topics = ["tech"]
+++

Would you mind sending me that little PDF you put on the forum again?

“Which one?”

The one where you showed us which way to go for our walk on Sunday.

“Oh, the map! But hang on a minute, Pierre-Henry. You asked me to get rid of the forum.”

Well, yes, I did ask you to remove the forum from the website. But you said you’d put the map in **the hiking group**!

Where are we meeting on Sunday, then?

## Do you remember Orca?

I’ve been rereading an old draft of mine on 01Script. At the time, I was doing quite a bit of work with Dolphin. It was a PHP application from BoonEx that allowed you to create your own social networking website.

I’d started the article with aeDating, the dating script from AEwebworks. I’d even made you a little list of what you got with each version of Dolphin.

Do you remember Ray? The webcam chat? And Orca, the forum?

Back then, as I explained in the draft, you could install Ray and Orca separately. I’d quite happily told you how to put the three of them together. Now, what happens the day you ring me up and say…

“Pierre-Henry, I’ve come across a lovely little forum. Would you be able to replace the one I’ve got on my Dolphin site? Oh, by the way, the groups are working beautifully. Leave those alone, will you?”

And here I am, inventing a hiking group and a Sunday walk, just to ask you what you’ve done with my PDF.

{{< figure src="/images/blog/sunday-walk-through-the-trees.webp" alt="Sunlight on the leaves above a river running through a wooded ravine." title="I can see the river all right. Which side did you say you’d be on?" caption="I can see the river all right. Which side did you say you’d be on? – Photo by Pierre-Henry" >}}

## I’ve even found it in the database for you!

You tell me you put the map in the group. Fair enough. I’ll have a look in the group’s tables.

By the way, if you’re curious to see where Orca went, have a look at [the forum configuration](https://github.com/boonex/dolphin.pro/blob/9f403c67c005828ff74c9490d86bf00ec3aafcbb/modules/boonex/forum/install/config.php#L16-L27). There you are, `BxOrca`. The module lists Dolphin 7.4.2 as compatible. That’s the copy of the code I’m looking at here.

And Ray? Follow [the call to `getApplicationContent`](https://github.com/boonex/dolphin.pro/blob/9f403c67c005828ff74c9490d86bf00ec3aafcbb/modules/boonex/chat/classes/BxChatModule.php#L26-L33) in the chat module. [The old Ray directory](https://github.com/boonex/dolphin.pro/blob/9f403c67c005828ff74c9490d86bf00ec3aafcbb/flash/modules/global/inc/header.inc.php#L35-L41) is called `flash/`. The function even [checks whether the chat is installed and enabled](https://github.com/boonex/dolphin.pro/blob/9f403c67c005828ff74c9490d86bf00ec3aafcbb/flash/modules/global/inc/content.inc.php#L168-L181) before going any further.

Now, you’ve posted a message in the group discussion. I’ll give your post the number 42. You can try this query on a local copy of the database, using your own post ID. I’m assuming you’ve kept the default `bx_groups_` prefix.

```sql
SELECT post_id, att_name, att_hash
FROM bx_groups_forum_attachments
WHERE post_id = 42
ORDER BY att_hash;
```

There it is in [the group’s attachments table](https://github.com/boonex/dolphin.pro/blob/9f403c67c005828ff74c9490d86bf00ec3aafcbb/modules/boonex/groups/install/sql/install.sql#L263-L273). I’ve called it `sortie.pdf`. You’ll have to excuse my French. I’ve already organised the walk [in French](https://articles.pierrehenry.be/blog/dolphin-forum-groupes-piece-jointe/) and I’d quite like us all to end up at the same place on Sunday!

Next to it, in `att_hash`, let’s say you’ve got `abC2345678`.

I must admit that, seeing the word *hash*, I’d have been quite tempted to calculate a checksum of the PDF. Have a look at [how Dolphin picks the name](https://github.com/boonex/dolphin.pro/blob/9f403c67c005828ff74c9490d86bf00ec3aafcbb/modules/boonex/forum/classes/DbForum.php#L981-L995). It picks ten characters at random and checks whether the identifier’s already taken.

Hang on to that capital C for me. We’ll be using it twice in a minute.

## a, ab, abC… How long is this going to take you?

To find out where Dolphin had put your file, I had a look at what it did when you asked for an export of your data.

In [the code that exports a member’s group contributions](https://github.com/boonex/dolphin.pro/blob/9f403c67c005828ff74c9490d86bf00ec3aafcbb/modules/boonex/groups/classes/BxGroupsExport.php#L59-L77), I came across this little line.

```php
$this->_sFilesBaseDir = 'modules/boonex/forum/data/attachments/';
```

Sorry, would you mind reading me the name of the directory immediately after `boonex/`?

I’m busy exporting your contribution to the hiking group and I’ve ended up in the forum directory!

The `_getFilePath` method takes the first character of the identifier, then the first two, then the first three. Finally, it appends the whole thing. Here’s where it expects to find your map, starting at the root of the Dolphin installation.

```text
modules/boonex/forum/data/attachments/a/ab/abC/abC2345678
```

Suppose I’ve copied all your group tables over to the new server and left that directory on the old one. I can tell you the name of your PDF, how big it is, which message you attached it to and even when you uploaded it.

I’m still having a bit of trouble working out how to get down to the river.

## When was the last time you exported your data?

“I’ve had the site for ten years. This is the first I’ve heard of an export!”

I can quite believe you. You did download the map yesterday, though.

So I went back and had a look at what happens when I click on your attachment.

[The group forum](https://github.com/boonex/dolphin.pro/blob/9f403c67c005828ff74c9490d86bf00ec3aafcbb/modules/boonex/forum/integrations/groups/config.php#L9-L13) loads the common forum configuration and sets the database prefix to `bx_groups_`. It keeps [the same directory for the files](https://github.com/boonex/dolphin.pro/blob/9f403c67c005828ff74c9490d86bf00ec3aafcbb/modules/boonex/forum/integrations/base/config.php#L16-L44). When I click, [the download method](https://github.com/boonex/dolphin.pro/blob/9f403c67c005828ff74c9490d86bf00ec3aafcbb/modules/boonex/forum/classes/Forum.php#L2288-L2315) checks my permissions and reads the file. And, funnily enough, [here are our three subdirectories again](https://github.com/boonex/dolphin.pro/blob/9f403c67c005828ff74c9490d86bf00ec3aafcbb/modules/boonex/forum/inc/util.inc.php#L277-L280).

Now, do me a favour. Open [the Groups module’s configuration file](https://github.com/boonex/dolphin.pro/blob/9f403c67c005828ff74c9490d86bf00ec3aafcbb/modules/boonex/groups/install/config.php#L79-L84) and go to line 81. Which module would you expect to find in the list of dependencies?

I’d have put money on finding the forum in there.

```php
'dependencies' => array(
),
```

Had I started with that file, I’d have told you I could do the job a good deal quicker!

## Would you mind choosing the file yourself?

If we were doing this on your site, I’d ask you to pick an attachment you’d already posted in a group you wanted to keep. Download it using your ordinary member account. Request an export of your data as well. Open the archive, find the file and keep both copies.

Back up the database and the files before you start. Incidentally, [the Groups uninstall script](https://github.com/boonex/dolphin.pro/blob/9f403c67c005828ff74c9490d86bf00ec3aafcbb/modules/boonex/groups/install/sql/uninstall.sql#L20-L30) drops the group’s attachment table. You can see why I’d be quite particular about which module you’re removing!

On an isolated copy of the site, make the change you had in mind. For the test, make sure the copy has to rely entirely on the files you’ve brought across. It’s quite easy to leave it pointing at the old directory and spend the afternoon testing the old site’s hard drive! Open the same message with the same account. Can you download the PDF again? Compare it byte for byte with the one you put aside. Request another export. Can you open the same map in that archive as well?

Do you know why I’m so keen on having you choose the file?

Left to my own devices, I’d start a discussion on the lovely new forum, attach a PDF, download it and tell you everything was working beautifully.

Then you’d ask me for yours.

Oh, you wanted the one you put there **last week**?

---

If you’ve got an old Dolphin installation handy, would you try something for me? Pick a file you put in a group years ago. Before you look, jot down the name of the directory you’d have backed up. I’d love to know whether you got it right.

On PierreWriter, I wrote in French about [what I learnt working with Dolphin](https://pierrewriter.com/2026/12/01/dolphin-2026-independance-numerique/). And if you’ve already found the file, I’ve got [a little exercise for you with an old forum link](/blog/dolphin-forum-migration-private-reply/). You’ll need two accounts and, funnily enough, a recipe for a chocolate cake.

And if you do happen to find my map, would you mind telling me which side of the river you’ll be on? I’d hate to spend Sunday waving at you.
