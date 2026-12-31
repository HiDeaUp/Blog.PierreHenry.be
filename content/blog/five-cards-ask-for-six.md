+++
title = "My App Can Give You Five Flashcards. Would You Mind Asking for Six?"
slug = "five-cards-ask-for-six"
date = "2026-12-31T04:01:32+00:00"
draft = false
description = "I had an appointment in Sydney and a day off to build VideoCards. Try the same interview three times and see how a cached answer can hide a missing API key."
summary = "I pasted a link to an interview into my lovely little app and went on about the logo. Would you mind asking me the first question?"
tags = ["Python", "Flask", "caching", "integration testing", "VideoCards"]
priority = true
priority_topics = ["tech"]
original_title = "Build an AI LEARNING PROJECT From SCRATCH (Step by Step)"
source_youtube = "https://www.youtube.com/watch?v=OVbRgj_1AZY"
+++

I’m in a hotel room in Sydney. If you’d been sitting next to me, you could have done me a little favour.

I’d just copied the link to an interview I’d done. I pasted it into VideoCards, clicked on Generate and… ah yes, there was an API key I needed to configure.

I go back to the home page. I’m delighted with it! I show you that you can change the number of cards, have a look at the README and make my first commit. A little bit later, I’m looking for my logo.

That’s where I’d have liked you to interrupt me.

Pierre-Henry, can I ask you the first question?

Beautiful! Go ahead. What’s your question?

Well, I haven’t the slightest idea. I’m still waiting for the first card!

## I’d taken the day off

I had an appointment in Sydney. I took the day off and thought, why don’t I have one of my little hermit weekends? I’d stay in a hotel and spend some time building things I fancied building.

Mind you, by the time I’d finished explaining my hermit weekend to you, I’d already shortened it to a night and a day. I’m showing you Darling Square behind me and I’m absolutely delighted with the way I’ve decided to spend my day off.

I know, I know! I’ve taken a day off from software engineering to do a bit of software engineering.

I’d been playing around with another learning project. I even opened the wrong directory while trying to show it to you. What I wanted this time was very simple. You give me a YouTube video you’re interested in. I give you a few questions about it. You try to answer one of them and turn the card over to see how you’ve got on.

I particularly wanted to try it with one of my own interviews. You’d think I’d have a slight advantage over you. I was there when we had the discussion. Let’s see what I can remember.

Let me get back to that little inconvenience with the API key.

{{< figure src="/images/blog/five-cards-ask-for-six.webp" alt="A French textbook open beside my yellow cup of coffee on a dark table." title="What can I tell you about the page I’ve just turned?" caption="What can I tell you about the page I’ve just turned? – Photo from Pierre-Henry’s collection" >}}

## By the way, which key was I looking for?

Watching the recording, you’ll hear me mention the YouTube API key. I’d like to correct something there, especially if you fancy running the project yourself.

I went back to the first commit. I do enjoy going back to the code I’ve written while I’m talking to you. Sometimes I wish I’d had a little look at it before opening my mouth!

In that version I was using YouTube’s oEmbed endpoint to get the title and the thumbnail. I was retrieving the captions with `youtube-transcript-api`. I found the check for the key in `generate_flashcards()`.

And the name of the environment variable I was looking for?

`OPENAI_API_KEY`.

I could have spent the rest of the day sorting out a YouTube Data API key. It wouldn’t have got me past that line of Python.

I can’t tell you how far that particular request got from the recording alone. But I can show you how I could have missed the problem altogether with the version we have today.

## You’ve already got five. Why are you asking me for six?

You’ve got an application that turns a video into flash cards. I’m going to give you the same video three times in a row. There’s one thing I’m going to change, and I’ll tell you straight away what it is.

I’d like five cards, please.

Lovely, there are my five cards.

Could I have six, please?

Ah, we’ve got a little problem. You’re telling me the service is unavailable.

No worries. Would you mind giving me five again?

Oh, thank you very much. There they are. Have you just fixed it?

I wanted the three replies from the same running application. So here’s exactly how we tried it with the more recent version of VideoCards.

We took a temporary directory for the cache and used the Flask test client. I didn’t want to send anybody’s interview anywhere for this little exercise. The details of the video and the transcript were fictitious. We blocked outgoing connections. We first prepared a set of five cards using the sample data in the project’s tests. We let the application go ahead and save the result itself.

At that point, I’ve got one file with five cards in it and absolutely nothing for six. For the three requests below, the real Python generation functions are back in place. There’s no key configured for the model. We kept the fictitious video details and captions in place. No network calls, no bill and, as you’re about to see, no sixth card.

I’d quite like you to see what happened before I show you where I’d put a breakpoint.

| What I asked for | HTTP response | How many cards did I get back? |
| --- | --- | --- |
| Five, already prepared | 200 | 5 |
| Six, same video | 503 | No deck |
| Five, same video | 200 | 5 |

If you’re wondering where I’m changing the five to a six, here’s the body of the request to `POST /api/process`. The video ID is the one we use in the tests.

```json
{"url":"abcdefghijk","num_cards":5}
```

Change the five to a six, then back to five. If you’d only seen the first reply, would you have let me carry on explaining what a fantastic job I’d done?

I probably would have!

## How many times did I go looking for the transcript?

Once, during those three requests. Would you believe it was the one occasion on which I didn’t give you any cards?

For the first request for five, the application looked on the disk, found the previously prepared result and returned it. It didn’t even have to find out what the title of the video was.

When I asked for six, it went looking for another file. There wasn’t one. It retrieved the video details and the transcript from our stand-ins. Then it got to the part where it was going to generate the cards. That’s where the missing configuration stopped it.

I requested five again and got my original five back.

Have a look at `cache_path(video_id, num_cards)` in the project. Among other things, I’m using the number of cards as part of the cache key, along with the video ID, the model name and the cache version. As far as I’m concerned, I’ve given you the very same interview. As far as that little function is concerned, they’re two different files.

By the way, had you given me a different interview, I could have kept you amused for quite some time checking whether you’d given me a valid link, whether the second video had captions and whether I could retrieve them.

You’ve just given me the very same interview. You’ve changed a five to a six.

Incidentally, if you’re going to try this on your own installation, have a look first to see whether you’ve already generated six as well. Otherwise, I’ve just given you a lovely little exercise in how to read two files off your hard drive!

## Would you have given me the go-ahead?

Would you like to see the answer we got from `GET /api/health` before we asked for the first set of five cards? The home page had just returned HTTP 200 as well.

```json
{"status":"ok","has_api_key":false}
```

I love seeing those two bits of information next to one another. I can open the application, navigate around it and retrieve a perfectly good set of cards I’ve already prepared. I can even give you a very convincing demonstration if I happen to pick that particular video with that particular number of cards.

Now, if I put something in the environment variable this evening and you see `true` tomorrow morning, would you let me get away with telling you I’ve fixed it?

You’d better ask me for the six cards again. I’ve only told you there’s something in the environment variable. You haven’t seen me generate anything yet.

I ran the sixteen tests in the project’s Python test file and added a seventeenth one for the five, six, five exercise in a temporary copy. All seventeen passed. I was particularly pleased with the one that got a 503. I’d have been a bit worried if you’d managed to generate a brand-new set of six cards with the network disconnected, no key and nobody providing the answers!

You’ll appreciate the irony. I’ve just given you seventeen passing tests and I still owe you a question about my interview.

## Would you like to try it without an API key?

Save this as `five_six.py` alongside `app.py` and `test_app.py`. With the project’s dependencies installed in a Python 3.11 or newer virtual environment, run `python five_six.py`. The script works in a temporary directory and uses the project’s own sample cards.

```python
from pathlib import Path
from tempfile import TemporaryDirectory
from unittest.mock import patch
import os
import app
from test_app import VIDEO, cards, summary

client = app.app.test_client()

def ask(n):
    return client.post('/api/process', json={'url': VIDEO, 'num_cards': n})

with (TemporaryDirectory() as tmp,
      patch.object(app, 'CACHE_DIR', Path(tmp)),
      patch.dict(os.environ, {}, clear=True),
      patch('socket.socket.connect', side_effect=AssertionError('Offline')),
      patch.object(app, 'get_video_metadata', return_value={
          'title': 'Interview', 'author': 'Fixture', 'thumbnail': 'local'
      }),
      patch.object(app, 'fetch_transcript', return_value='Fixture') as captions):
    with (patch.object(app, 'generate_flashcards', return_value=cards()),
          patch.object(app, 'generate_summary', return_value=summary())):
        assert ask(5).status_code == 200

    captions.reset_mock()
    assert client.get('/').status_code == 200
    print(client.get('/api/health').get_json())
    for n in (5, 6, 5):
        response = ask(n)
        print(n, response.status_code, captions.call_count)
```

The last column counts how many times we’ve asked for the captions since we prepared the sample deck. I got `5 200 0`, `6 503 1` and `5 200 1`.

Replace the last five with a six. What do you think the caption counter will say if you ask me for six twice? Bear in mind that I haven’t saved a six-card file anywhere.

## I’d have been delighted to see the back of that card

Towards the end of that recording I’m having a very nice time with my logo. I ask for it to be added. I go back, have another look and realise I’ve already done it. I push my changes, have a look at the repository, see the logo and publish `v1.0.0`.

And do you know what I’d dearly love to put on the screen before showing you any of that?

The back of the first card.

Imagine we’ve got a freshly generated deck in front of us. Pick a question and see if you can remember what the person said. Then turn the card over. If you disagree with the answer I’ve given you, I’d love you to take me back to the bit of the interview where you heard something different.

That’s where I’d love to have a discussion with you. We’ve got your answer, my card and the person who actually answered the question. There’s even a chance that you’ve been listening a little bit more attentively to my interview than I have!

Mind you, if you’d like to try this right away, I’ve got a question for you. You can answer it without installing anything.

Which of my three requests went looking for the transcript?

I’ll give you a little hint. It’s the only one for which you couldn’t have turned a card over.

---

Pick an interview you’d like to remember. Here’s [VideoCards](https://github.com/EfficientTools/learning-from-videos-to-flashcards), and here are [the tests](https://github.com/EfficientTools/learning-from-videos-to-flashcards/blob/main/test_app.py). Send me the first question you’d put on a card. Give me a chance to answer before you send me the link!
