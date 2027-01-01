+++
title = "I Made My Photo 30 Pixels Wider and Saved You 1,006 Bytes"
slug = "resize-webp-tower-window"
date = "2027-01-01T14:28:50+00:00"
draft = false
description = "I resized a 330-pixel photo to 360, 720 and 1,440 pixels for my Hugo blog. Run the ImageMagick commands and see which WebP you’d send to your reader."
summary = "I’m trying to show you two little openings in a tower. How on earth did I manage to make my photograph smaller by making it 30 pixels wider?"
tags = ["ImageMagick", "WebP", "Hugo", "web performance", "photography"]
priority = true
priority_topics = ["tech"]
original_title = "Your Website Is Too Slow. Here’s How to Fix It"
source_youtube = "https://www.youtube.com/watch?v=0BXjygfMQgM"
+++

See the little opening in the tower? There’s another one just underneath it.

Would you mind telling me what you can see inside?

{{< figure src="/images/blog/window-in-the-tower.webp?v=3" wide=true alt="Two small dark openings, one above the other, in a square stone tower on the hill behind the rooftops." link="/images/blog/tower-full-size.webp" title="Click to zoom in on the bars across the lower window." caption="I’ve got a very good view of the tower. I’m curious to know what the view’s like from up there. – Photo by Pierre-Henry" >}}

Can you see the bars across the lower one? Now, would you mind having a look at [the first photograph I put on this page](/images/blog/tower-330.webp)?

“Pierre-Henry, I can hardly see the window!”

Ah, hang on. I’ve got a much bigger one here. It’s 1,440 pixels wide. Would you like it?

I’d better tell you how I made it. I took the little 330-pixel preview you’ve just opened and enlarged it.

“I could have done that myself!”

Absolutely! You could have zoomed in. I was going to ask you to download an extra 37,836 bytes for the privilege. :-)

For the photograph at the top of the page, I went back to the 4,608-pixel original in my photo library. That’s how I got the bars back.

## How wide would you like it?

[Sixteen seconds into my video](https://youtube.com/watch?v=0BXjygfMQgM&t=16s), I’m already telling you to look at the size of your images. A little bit later on, [I go back to my notes and start talking about image formats again](https://youtube.com/watch?v=0BXjygfMQgM&t=311s). PNG, JPEG, WebP, AVIF…

I thought I’d try it on the very page you’re reading. I took a little JPEG preview from my photo library. It’s 330 pixels wide by 247 pixels high and takes up 28,892 bytes. I went back to that very same JPEG for each of the following examples.

How did I come up with 1,440, by the way? I went into my Hugo theme and found this little variable in my CSS.

```css {linenos=false}
--width: 720px;
```

There you go. Seven hundred and twenty. Two image pixels per CSS pixel and I’ve got my 1,440. Shall I put that in my script and run it on all my pictures?

Actually, let’s ask you for a much smaller favour. Would you be prepared to download an extra 30 pixels in width?

## Do you want the 330 or the 360?

I called the JPEG preview `tower.jpg`. Here’s my little test. I used ImageMagick 7.1.2-18 on my Mac, in a directory with just the JPEG to start with. You’ll get your own figures with your photograph and your version of the encoder.

```bash {linenos=false}
magick tower.jpg -auto-orient -strip -quality 82 tower.webp
magick tower.jpg -auto-orient -strip -resize 360x -quality 82 tower-360.webp
magick tower.jpg -auto-orient -strip -resize 720x -quality 82 tower-720.webp
magick tower.jpg -auto-orient -strip -resize 1440x -quality 82 tower-1440.webp
magick identify -format '%f %wx%h %B\n' tower*.webp
```

| File | Dimensions in pixels | Bytes |
| --- | ---: | ---: |
| `tower.webp` | 330 × 247 | 11,828 |
| `tower-360.webp` | 360 × 269 | 10,822 |
| `tower-720.webp` | 720 × 539 | 22,636 |
| `tower-1440.webp` | 1,440 × 1,078 | 49,664 |

Hang on a minute. I’ve given you 30 extra pixels in width and saved you **1,006 bytes**. I went back to check whether I’d changed the quality setting inadvertently. No, I’d left it at 82.

And my big, supposedly optimised WebP is considerably heavier than the JPEG I started with!

Now, why on earth did I go up by 30?

So I tried **331**. One extra pixel in width. I got 10,242 bytes.

At this stage, I might as well have a bit of fun. I tried every single width from 330 to 380 pixels inclusive. Guess which of the 51 files took up the most space?

The 330-pixel one. The very one I’d decided to send you to save bandwidth!

The smallest of the lot was 335 pixels wide and took up 10,138 bytes. Now, before you go off and change your export settings to 335, would you mind taking a photograph of something else? :-)

Have a little look at the edge of one of those roofs against the sky. Change the width by one pixel and the samples along that edge can pick up a slightly different mixture of the roof and the sky. I’ve given the encoder a different picture to compress. I’d have to investigate a bit further to tell you exactly where my 1,006 bytes went.

## Did you see the little greater-than sign?

Here’s the one I’d put in my script, assuming I wanted to limit the width to 1,440 pixels.

```bash {linenos=false}
magick tower.jpg -auto-orient -strip -resize '1440x>' -quality 82 limit.webp
cmp tower.webp limit.webp
```

Mind you, keep the quotes around `1440x>`. I’d quite like ImageMagick to get my greater-than sign. My shell would be only too delighted to use it to redirect the output!

`cmp` didn’t have an awful lot to say. It exited with a status of zero. The two files were identical, right down to the last byte.

Now try it with the two photographs. Give my script the 330-pixel preview and it leaves it alone. Give it the [4,608-pixel photograph](/images/blog/tower-full-size.webp) and it brings it down to 1,440.

And as for the 1,690 bytes I could have saved by going from 330 to 335, I’d still have to go back to my photo library to show you those bars.

## Which one did you receive?

[When I eventually remember where to click in Chrome](https://youtube.com/watch?v=0BXjygfMQgM&t=485s), I show you the Network tab. If you’re reading this on my blog, you can check up on me.

Right-click on the photograph, click **Inspect**, select **Network** and tick **Disable cache** with DevTools open. Reload the page. Scroll back down to the tower. I use lazy loading, so you might have to go down the page a little bit before you see the request. Filter on `window-in-the-tower`.

I went back to my original JPEG. This time I kept all **4,608 × 3,456 pixels**. Here’s how I made the WebP you’ve got at the top of this page.

```bash {linenos=false}
magick tower-original.jpg -auto-orient -strip -quality 92 window-in-the-tower.webp
```

That one takes up **1,537,128 bytes**. I’m quite happy to spend those extra bytes if you can actually see what I’m asking you to look at. If you click on the photograph, you can open it in a tab of its own and zoom in.

If you’re curious, try this in the Console once you can see the photograph.

```javascript {linenos=false}
const tower = document.querySelector('img[src*="window-in-the-tower"]')
console.log(tower.currentSrc)
console.log(tower.naturalWidth)
console.log(tower.getBoundingClientRect().width)
```

The first one tells you which file your browser picked. The second one should give you 4,608 with my file. Now, have a little look at the third one. That’s how wide the photograph actually is on your page, in CSS pixels.

Remember my 720 pixels? Have a look at the third figure on a big screen. You might get **1,120**. How on earth did I manage to fit a 1,120-pixel photograph into 720 pixels?

I cheated a little bit. Have a look at the left edge of the photograph and then at the first letter of this paragraph. I’ve let the photograph stick out on both sides. It takes up 92% of the width of your browser window, up to a maximum of 1,120 CSS pixels. The text still stops at 720.

Try making the window a good bit narrower and run the last line again. How small can you make that tower without saving a single byte on the file?

You may even see a different figure in the Network tab from the 1,537,128 bytes I measured for the photograph at the top. Have a look at the content type and the response headers. A CDN can convert the image again and the transfer size can include the headers. On your next visit with the cache enabled, you may already have the photograph. All I’ve measured here is the size of my files.

---

Before you go, could you try the first two ImageMagick commands with a photograph of your own? If it’s 640 pixels wide, for instance, change `360x` to `641x` in the second one. Give the output files different names.

[Would you mind leaving me the two file sizes under the video?](https://youtube.com/watch?v=0BXjygfMQgM) I’d love to know what happens to that extra pixel of yours. And you can keep your photograph to yourself.

By the way, if you happen to have been up that tower, I’ve still got a little question for you.
