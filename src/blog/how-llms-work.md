---
date: 2026-12-11
title: "How Large Language Models Work: A Reading Note"
category: "Language Models"
cover: /assets/uploads/blog-cover-how-llms-work.webp
cover_alt: "Purple and cream type blocks form a path that branches into several possible continuations."
excerpt: "A reading note on next-token prediction, instruction tuning, and evaluating answers against retrieved evidence."
external_url: ""
draft: false
topics: [LanguageModels, RAG, Evaluation]
---

Andreas Stöffelbauer’s [How Large Language Models Work](https://medium.com/data-science-at-microsoft/how-large-language-models-work-91c362f5b78f) introduces pre-training and instruction tuning. This note connects that distinction to a question I use when reading about retrieval-augmented generation: where does an answer get its evidence?

## Separate the learned task from the application

A next-token model learns to estimate a distribution over possible continuations of its input. Instruction tuning changes the behavior you see when asking for an explanation, a structured answer, or another task. A system that feels responsive can still be uncertain about a specific fact. When evaluating an application, look at the task you actually want the user to complete.

## Inspect the evidence path

A retrieval-augmented application first selects passages and then supplies them as context when generating a response. A failure can happen at either stage. The retriever may miss a relevant passage, or the generator may misread a passage it received. The [dual-engine search project](/blog/designing-dual-engine-document-search/) gives an example of checking retrieval and answer evidence separately.

## Try three cases

Ask a question whose answer appears plainly in a supplied passage, then try a question whose answer is absent. Finally, provide two plausible passages that disagree. Compare whether the answer points to the right text, abstains where appropriate, and explains the disagreement. Write down expected behavior before running the cases, and keep a few examples alongside any aggregate score.

This short exercise separates language fluency from evidence handling. It also helps identify whether a failure is likely to require better retrieval, clearer instructions, or a different evaluation case.
