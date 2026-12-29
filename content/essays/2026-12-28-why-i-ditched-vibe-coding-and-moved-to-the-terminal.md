---
title: "Why I Ditched Vibe Coding and Moved to the Terminal"
slug: "why-i-ditched-vibe-coding-and-moved-to-the-terminal"
date: "2026-12-28T22:00:00-05:00"
description: "How AI autocomplete weakened my debugging instincts, why Rust's borrow checker exposed the gap, and why I switched to Helix in a plain terminal to rebuild first-principles control."
excerpt: "How AI autocomplete weakened my debugging instincts, why Rust's borrow checker exposed the gap, and why I moved to Helix in a plain terminal."
topics: [rust, ai]
---

Over the past year, AI became the default layer between me and my code. At work, the incentive is clear: ship features fast. I started relying on LLMs across the entire loop, from breaking down Jira tickets and reading unfamiliar modules to designing changes and writing the implementation.

Speed turns into habit quickly, and that habit followed me into my personal projects. Instead of working through a design problem from scratch, I would hand an LLM rough requirements, ask it to clean up the spec, let it propose the structure, and watch it generate the code.

## When the cracks showed

After months of working that way, the cost became hard to ignore. Reading an unfamiliar codebase and tracing execution paths by hand felt slower than it used to. Debugging carried more friction because I had stopped building a thorough mental model before editing files. Locating where a change belonged took longer, and my instinct for reasoning through systems problems from first principles had dulled.

In garbage-collected languages like Go or TypeScript, you can coast on generated code for a long time before that shallow understanding bites you. Rust removed that cushion immediately. I could produce code that compiled and passed basic checks, yet when something subtle broke, I did not own the mental model behind what the code was doing.

## The borrow checker exposes every shortcut

Nothing reveals the gap between prompting and understanding faster than Rust's borrow checker.

Fighting the borrow checker by hand is frustrating. You write code that looks reasonable from years of backend work, and `rustc` rejects it with `E0382` (use of moved value) or `E0502` (cannot borrow as mutable because it is also borrowed as immutable). Early on, it feels like the compiler is fighting your intent on every second function signature.

With AI autocomplete active, the temptation is to make the red squiggles vanish as fast as possible. An LLM will happily silence a borrow error by inserting `.clone()`, wrapping state in `Arc<Mutex<T>>`, or cloning into an owned `String` just to appease the lifetime checker:

```rust
// The quick AI patch: compiles cleanly, hides the ownership mistake
fn record_event(events: &mut Vec<String>, latest: &str) {
    let snapshot = events.clone(); // unnecessary allocation to avoid aliasing rules
    if !snapshot.contains(&latest.to_string()) {
        events.push(latest.to_string());
    }
}
```

The build turns green and you move on, having learned nothing about why the original borrow conflicted in the first place. When you remove the prompt box and sit with the compiler error yourself, you have to trace who owns the data, how long each reference lives, and whether your data structure itself is shaped wrong:

```rust
// Resolving the borrow by separating the read from the mutation
fn record_event(events: &mut Vec<String>, latest: &str) {
    let exists = events.iter().any(|item| item == latest);
    if !exists {
        events.push(latest.to_owned());
    }
}
```

That friction is annoying in the moment, especially when a twenty-line change takes twenty minutes to satisfy `rustc`. Yet every borrow error you resolve without a prompt forces you to internalize aliasing, lifetimes, and ownership boundaries in a way passive autocomplete never builds.[^1]

## Willpower failed, so I changed the environment

Deciding to pause AI-assisted coding was easy. Sticking to it inside my existing editor was impossible. My VS Code setup already had GitHub Copilot and aggressive inline completions wired in. The moment I hit a stubborn borrow-checker error or a stretch of mental friction, muscle memory took over and I reached for a prompt before finishing the thought.

Willpower was too weak against a one-keystroke escape hatch, so I changed the environment instead. I closed VS Code and installed [Helix](https://helix-editor.com/), a modal, terminal-based editor written in Rust, with zero AI tooling configured.

Stripping the workspace down to a plain terminal changes how you interact with code. Without sidebars, popups, and ghost text constantly guessing the next line, you have to keep a working map of the file and its types in your head. Navigating with deliberate modal keybindings forces active recall instead of passive scrolling. The learning curve adds real friction at first, similar to picking up an instrument, and it cuts raw typing speed. Right now, slowing down is the entire reason for making the switch.

## Deliberate practice in two terminal splits

My Rust setup today is intentionally bare: two terminal splits, one running Helix and the other running [rustlings](https://github.com/rust-lang/rustlings). I treat it like running scales without backing tracks. I write each solution by hand, read the full compiler diagnostic when my assumptions break down, and fix the ownership or type error myself until the reasoning holds.

![Two terminal splits showing Helix editing if1.rs on the left and rustlings displaying a Rust E0308 compiler error at 14 of 94 exercises on the right](/images/helix-rustlings-split.webp "Two terminal splits: Helix in normal mode on the left, rustlings compiler output at 14/94 on the right.")

I am 14 exercises into the 94-problem track. Progress is slower than prompting, and borrow-checker errors still test my patience when I get lazy about lifetimes. It takes more mental effort per line, and for the first time in a year, I feel in command of my own code again.

[^1]: See [The Rust Programming Language: References and Borrowing](https://doc.rust-lang.org/book/ch04-02-references-and-borrowing.html) for the aliasing and mutability rules enforced by `rustc`.
