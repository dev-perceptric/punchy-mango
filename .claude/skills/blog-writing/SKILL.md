---
name: blog-writing
description: Use for writing or rewriting any Punchy Mango blog post (blog/posts/*.md). The goal is to emulate the style of the owner's sample articles.
---

# Writing the Punchy Mango blog

The only goal is to emulate the samples: their structure, topics, tone and style. Read at least one in full right before you write, and let your ear do the work. The notes below are what stood out in them. They're reminders and never a checklist, so don't force a post into them.

## The samples

- https://www.gumloop.com/blog/best-ai-apps
- https://www.gumloop.com/blog/open-weight-ai-models
- https://www.gumloop.com/blog/lindy-ai-alternatives

## What the owner asked for

- Never say Punchy Mango is our own product. Review it like every other tool on the list, with its cons.
- Every article covers at least 11 to 14 tools, how-tos included.

## What stood out in the samples

- One person talking. "I", contractions, short paragraphs of one to three sentences, plain words.
- The opening is about the writer's own view of the topic, then "here's what's in this post", then a casual handoff ("Okay, let's get into it").
- A short "What is X?" and a "how I chose" or "what to look for" section with a bullet list, before the tools.
- "Here are the best X:" followed by a plain list of names, then each tool in depth.
- Each tool: picture, Best for, Pricing, How I'd use it. Then "X is a ..." and one small, concrete situation ("Say you're redoing your pricing page"). Then likes, cons, an "Overall, ..." line and the plans.
- Opinions out loud, side notes in brackets, comparisons with the other tools on the list.
- The end answers "which one should you use?" with "Go with X if ..." lines, then a thought about where it's all heading and a friendly send-off. No FAQ, no comparison table.

## Keep it true

- The samples say it openly when the writer hasn't used something ("I haven't used it yet, so this is based on what they published"). Do the same. Write "How I'd use it", and never invent tests, results, customers or time spent with a tool. Never call a post independent or unbiased either.
- Prices and plans live in `blog/tools.mjs`. Check them on the company's own page before a new post, then run `npm run blog`.
