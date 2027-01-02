---
title: "Five Years of Going Nowhere: How I Mistook Motion for Progress"
slug: "five-years-of-going-nowhere"
date: "2026-12-30T18:05:00-05:00"
description: "Five years of jumping between NFTs, blockchain, Rust, Next.js, AI, and half-finished projects taught me how curiosity turns into avoidance, and why I stripped my focus down to Rust and distributed systems."
excerpt: "Five years of jumping between frameworks, papers, and half-finished projects taught me how curiosity turns into avoidance, and why I stripped my focus down to Rust and distributed systems."
topics: [rust, systems]
---

For about five years, I thought I was making progress. Looking back, I was mostly keeping myself busy.

I spent a lot of time researching, watching tutorials, and starting projects I never finished. Every week there was a new tool or framework that felt urgent, and every month I would drop whatever I was doing to chase something that seemed more important or more future-proof.

I am writing this mostly to be honest with myself, and maybe to save someone else a few years of the same loop.

## How it started

It started with NFTs. I wasn't trying to flip them; I wanted to know how they worked under the hood. What actually happens when a token gets minted? How is ownership tracked on-chain?

Those questions led me into blockchain itself. I didn't just want to use apps; I wanted to understand how protocols, consensus, and distributed systems work. That meant learning cryptography, so I spent weeks reading about hash functions, digital signatures, and zero-knowledge proofs.

Somewhere in the middle of that, I found Rust. I liked the idea of memory safety without a garbage collector, and a lot of the systems and blockchain projects I respected were using it. It felt like the right language to learn.

The problem was that Rust is hard. The borrow checker made me feel slow, ownership didn't click right away, and lifetimes were frustrating. So I switched to Next.js because it was easier to get something working on screen. I started a project, hit a wall, saw a video about another framework, and started over.

Then AI took off, and I got pulled into that too. Prompt engineering, language models, AI coding tools. I read everything I could find and spent a lot of time thinking about where it was all going.

Around then, I got stuck on a project I called Proof of Terms. Whenever I tried reading whitepapers on consensus or distributed systems, I kept tripping over the vocabulary: Merkle trees, Byzantine fault tolerance, sharding, finality. Every paper assumed you already knew the language. So I wanted to build a small Rust dictionary app for dense technical terms.

Collecting definitions by hand was slow, so I decided to automate it with a term extraction engine. I didn't know how to build one, which sent me down an NLP rabbit hole. Tokenization, part-of-speech tagging, statistical scoring. Every paper I read cited three more. Eventually I started thinking about making it a decentralized term extraction engine for a decentralized dictionary, which dragged me into peer-to-peer networking and distributed architecture.

Then the scope got even worse. AI agents were all anyone talked about, so I started sketching out an idea in my head where autonomous agents handled network routing, a blockchain handled verification, and zero-knowledge proofs handled privacy. Suddenly I was reading about TCP/IP and packet routing on top of everything else. What started as a simple dictionary app had turned into trying to redesign the internet, while I still couldn't write a basic Rust program without looking up the docs every five minutes or asking an AI to fix my code.

At the same time, I was trying to grow an X account. I was posting threads about what I was reading and watching engagement numbers. It turned learning into something I was performing for other people, even though privately I knew I didn't have much real depth to back it up.

That cycle went on for five years. NFTs, blockchain, cryptography, Rust, Next.js, AI, NLP, distributed systems, networking, social media, and then back to the beginning.

## What was actually going on

At the time, I told myself I was being strategic and building a broad foundation. In reality, a few bad habits were running the show.

A lot of what I called curiosity was fear. Every time a subject got difficult, I found a new topic to jump to. The moment Rust's borrow checker made me feel stuck, I convinced myself I needed to study cryptography first. The moment coding got tedious, I went back to reading research papers. Switching felt smart, but most of the time I was avoiding friction.

I was also good at procrastinating in ways that looked like work. Tweaking my dev setup, designing architectures in my head, reading papers for projects I hadn't started, and writing threads about topics I only half understood. Planning feels like progress, even when you haven't built anything.

On top of that, I was anxious about falling behind. Tech moves fast, and there is always a new model, a new protocol, or a new tool every week. I was so worried about spending months on the wrong thing that I never went deep on anything.

## The cost

Five years is a long time to spend skimming the surface.

I didn't come away with nothing. I can hold a decent conversation about consensus, cryptography, NLP, or web frameworks. But fragments don't add up to real engineering skill, and they don't help you build reliable software.

If I had stuck with Rust and distributed systems for those five years, I would actually know what I was doing by now. Instead, I had a browser full of bookmarks, a pile of half-finished repos, and a constant low-grade exhaustion from switching contexts all the time.

The worst part was knowing it was happening. I wrote about analysis paralysis and tutorial hell in my own notes, and I still kept doing it.

## The shift

One night, I realized I had spent hours researching what to build and how to structure it without writing a single line of code. I had a dozen tabs open and zero commits.

Even when I did build things, I had started leaning too hard on AI to write boilerplate and fill in the gaps in my own knowledge. It got things on screen faster, sure, but it felt hollow. If you can't reason through the code you're shipping, you didn't really build it.

So I dropped the big ideas and wrote a small, ugly CLI tool in Rust from scratch. No fancy architecture, no shortcuts. Just me, the compiler, and the documentation. Finishing that one tiny program taught me more about Rust's ownership model than months of reading ever did.

## How I'm approaching things now

I've tried to strip things down to something simpler.

I am sticking to one language and one domain: Rust and distributed systems. I want to understand how machines agree on order, store state safely, talk over unreliable networks, and reach consensus. If I need cryptography or networking along the way, I'll learn it when the code requires it, not as a separate side quest.

I also stopped using AI to write code while I'm learning and moved to a plain terminal editor. It is slower and more frustrating, which is kind of the point. Working through compiler errors by hand is the only way the concepts stick for me.

Instead of trying to build a massive protocol from day one, I'm taking it one small piece at a time. Right now I'm working through basic Rust exercises. Next, I plan to build a small crate around time and causal ordering (`time-core`), and from there work my way through Merkle proofs, storage engines, networking, and consensus. The rule I'm trying to keep is simple: don't move on to the next thing until the current piece works and I understand every line of it.

I also stepped away from social media. I still take notes and put essays here when I have something worth saying, but only after the work is done, not as a way to chase attention. And when a new framework or research topic catches my eye, I write it down in a notebook and go back to whatever I'm currently building.

## Looking back

If I could give my younger self any advice, it would be pretty boring. A five-year plan doesn't mean much if you didn't write any code today. Feeling stuck isn't a sign to switch topics; it's usually the exact point where you're about to learn something. Reading and watching tutorials are not the same thing as building, breaking things, and staring at compiler errors until they make sense.

The tech industry is always going to tell you that you're falling behind if you aren't chasing the newest thing. Most of it is noise. The engineers whose work I admire didn't get there by sampling every trend. They went deep on one thing until they understood how it worked from the ground up.

I can't get those five years back, and I definitely don't have it all figured out now. I'm still learning the fundamentals. I'm finally willing to be patient about it.
