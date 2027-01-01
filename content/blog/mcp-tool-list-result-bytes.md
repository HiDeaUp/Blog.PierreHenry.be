+++
title = "I Asked My MCP Server for One Line. Then I Wanted the Next One."
slug = "mcp-tool-list-result-bytes"
date = "2027-01-01T15:37:31+00:00"
draft = false
description = "I measured tools/list and tools/call in a local MCP client. One page took 81 bytes. Asking for the same two entries separately took 118. Try it with my Node.js example."
summary = "I was delighted with the 29 bytes I’d managed to save you. Then you had the cheek to ask me for the next line in the book."
tags = ["Model Context Protocol", "JavaScript", "Node.js", "developer tools", "AI agents"]
priority = true
priority_topics = ["tech"]
original_title = "The Skill That Turns Average Developers Into Top Problem Solvers"
source_youtube = "https://www.youtube.com/watch?v=d5mdjJp8JyM"
+++

If you’ve got an HTML reference book handy, would you mind opening it at the letter K for me?

I’m looking for `kbd`. Could you send me a little example with the F1 key?

`<kbd>F1</kbd>`

Perfect, thanks a million!

Did you send me the rest of the page as well?

You didn’t? Ah, fair enough.

{{< figure src="/images/blog/one-entry-in-my-html-book.webp" alt="Close-up of the kbd entry on a page of my HTML reference book." title="Would you keep your finger there?" caption="You’ve found the right page. How much of it are you going to send me? – Photo by Pierre-Henry" >}}

Incidentally, would you mind keeping your finger there for a minute? I’ve got something else to ask you.

## I owe you a correction

I’d like to show you [one of my repositories on GitHub](https://github.com/OpenData4Science/MCP-Server-API).

It’s called `MCP-Server-API`.

I tried two of my Fastify routes locally. I asked for `/v1/discovery`, followed the `content_endpoint` it gave me to `/v1/content` and got my four example descriptions back.

Now, if you’ve read [my original article](/blog/how-i-connected-ai-models-to-any-service-without-extra-code/), you’d be perfectly entitled to ask me how you’re supposed to connect your MCP client to it.

Well, I called that project an MCP server and I got that wrong. I’d written a REST API to describe services. I can follow the link from one endpoint to the other quite happily. I can’t take an MCP client and call `listTools()` on that application. I’ve explained the distinction [in the README](https://github.com/OpenData4Science/MCP-Server-API#readme).

I’ve written a separate client and server for the book with the Model Context Protocol (MCP) SDK for JavaScript. I’ve put both in the same file.

## I haven’t even asked for F1 yet

In [the recording](https://youtube.com/watch?v=d5mdjJp8JyM&t=37s), I suggest you pick a problem you have yourself. That way, you’re the one who’ll have to put up with the application you’ve developed. A little bit further on, I discuss [what connecting MCP servers can do to your AI assistant’s context window](https://youtube.com/watch?v=d5mdjJp8JyM&t=206s).

Listening to myself again, I’d have liked somebody to interrupt me at that very moment.

*Pierre-Henry, would you mind showing me what you’ve actually sent to the model?*

Here’s [the file I ran](/examples/one-page.mjs). Save it as `one-page.mjs` in a new directory. I used Node.js 22.22.3. From that directory, run `npm install --ignore-scripts @modelcontextprotocol/sdk@1.30.0 zod@4.5.4` and then `node one-page.mjs`.

After installing the packages, you can disconnect from the Internet. The client and server talk to each other in memory. I tell the client which tool to call.

I’ve made up two examples. That’s my entire book. If you fancy translating it into French, it shouldn’t take you too long.

After connecting, I ask the server which tools it has. I get one back, `html_example`. I can give it `kbd` or `samp`.

I put an assertion straight after `listTools()`. If the function that looks up an example has already been called, my test fails.

It passed. I’d received **288 bytes** for the list.

Where on earth have I managed to find 288 bytes? I only wanted F1!

Have a look at the object you get back from `listTools()`. You’ll find the name of the tool, the description I’ve written for it and the schema telling you, amongst other things, which two values you can give me.

I’ve used `JSON.stringify` on the object returned by `listTools()` and measured the UTF-8 bytes with `Buffer.byteLength`. I do the same with the result of each `callTool()`.

I’m leaving out the connection setup, requests and JSON-RPC envelopes. How many model tokens have I used? None. I haven’t connected a model.

## Would you like a bit of CSS with your HTML?

I call `html_example` with `kbd` and I get `<kbd>F1</kbd>`. Thirteen bytes of text. The result object, with the information about the type of content, comes to **52 bytes**.

I start again. This time I make a second tool available to you, `css_example`. All I’ve put in the function is an exception. If we call it by mistake, it’ll make an awful fuss.

The list has gone up to **571 bytes**. My HTML example? Exactly the same 52 bytes. I’ve actually compared the two result objects in the script.

So, if you ask me how many times I used the CSS tool, I can tell you very precisely. Zero.

That’s an extra **283 bytes** in my list. I’ve received the name, description and input schema of a tool I haven’t used once.

You could keep that list in your application and pass on just the HTML tool to a model. To check my comment about the context window, I’d be very interested to see **what you actually send to the model**. I can’t tell you how many tokens you’ve used by looking at my 571 bytes.

## I’ve removed the CSS tool. What’s the extra line doing there?

Back to 288 bytes. This time I’ve changed the function behind `html_example`. Same description, same arguments.

Would you mind asking me for `kbd` again?

This time I’ve given you the whole of my two-line book.

`<kbd>F1</kbd>`

`<samp>File not found</samp>`

Incidentally, if you’ve just spent the last few seconds wondering which file you’re missing, *File not found* is the example. My apologies! :-)

That’s 41 bytes of text, including the line break, and **81 bytes** for the result. I compared the catalogue with the one I received the first time round. They’re identical.

Would the developer who wrote that function mind telling me why on earth he’s sent me the second line?

Ah, that’s me.

## Do you still have the book open?

I’d like an example of `samp`, please.

Ah, you’ve already given it to me!

A minute ago, I was complaining about the extra 29 bytes you’d sent me. Out of curiosity, I went back to my first implementation and asked it for the two entries separately.

The first result came to 52 bytes. The second one came to 66. I’ve just received **118 bytes** to get the very same two examples you’d given me in 81. The last assertion in the script joins the lines with a line break and compares them with the page.

I had a bit of fun trying to find the **37 bytes**. Take the thirteen bytes for `<kbd>F1</kbd>` away from the 52. I’ve used 39 bytes to wrap my text. For the two individual results I’ve used those 39 bytes twice. With the page, I pay them once and spend two bytes on the escaped line break in the JSON. There’s my 37!

Add the same 288-byte catalogue once on each side if you’d like to include it. I get **406** and **369** respectively.

I’ve been cheating, by the way. I wrote both questions myself. I knew perfectly well which two examples to put beside one another.

Have another look at my photograph. Can you see `samp` anywhere? Had you sent me the whole page you can see in that photograph, I’d still be waiting for my second example.

There’s an experiment I’d be much more interested in doing with you if you’re [trying to keep your application simple](https://youtube.com/watch?v=d5mdjJp8JyM&t=103s). Take the last few questions you put to one of your tools. Cover up the second question. Decide how much you’d like to send me for the first one. Now uncover the second question.

How many times did you manage to save me a trip back to the book?

Oh, you can close the book now. Thanks for keeping your finger there all that time! :-)

---

Have a look at [my example](/examples/one-page.mjs) and change the `F1` in `<kbd>F1</kbd>` to `F12`. Before you run it again, what do you think will happen to the 288, the 81 and the 118? [Leave me your three figures under the recording](https://youtube.com/watch?v=d5mdjJp8JyM). If you managed to change the first figure as well, I’d be particularly curious to see where you’ve put that extra digit.
