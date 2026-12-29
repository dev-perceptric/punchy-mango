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

## The daily batch

The owner wants 2, 3 or 4 new posts every day at random times, with best-of, how-to and alternatives posts mixed. The server keeps each one hidden until its `live` time.

1. The scheduled task's calendar says which posts go out and when. A day runs from 6 am to 6 am the next morning in New York. The calendar is private, so it never goes into this public repo.
2. A post that's already in `blog/posts` only needs its prices checked. If every post of the day is there and checked, stop.
3. If a topic would come out nearly the same as a post that's there, find an angle of its own for it, and leave it out when there isn't one.
4. Read one sample post, and one of our posts of the same type, before writing. Each post gets its own opening, sections, examples and picks. Read the day's posts side by side at the end and rewrite whatever repeats.
5. A tool that isn't in `blog/tools.mjs` yet: `node blog/make/tool.mjs <id> <homepage> <pricing page>`, look at both pictures, and write its facts from the words it prints. Read the pricing page again for any tool here whose price was last read over 30 days ago (`git log -L` on its line tells you). Leave out a tool when its site can't be read.
6. File: `blog/posts/NN-slug.md`, the next number, front matter `title, keyword, kind, live, desc`, where `live` is the calendar's time and there's no `date`. `kind` is `Best tools`, `How to` or `Alternatives`. Only link to posts that are live by then.
7. Cover: `node blog/make/cover.mjs <cover kit folder> '<spec>'`, then look at it.
8. `npm run blog`, `npm test`, and look at one new page on a desktop and a phone width.
9. Check every price, limit and feature in the new posts against what the companies' pages said today. Cut what you can't back up.
10. Commit, rebase on `main` if it moved, and push to `main`. That puts it on the server. Never push when a test fails.
11. A few minutes later, a new post's address should answer 404 until its time, and `/blog` should still answer 200.

A smaller batch of good posts beats a full one with a weak post in it. If only one holds up, publish one and say so.
