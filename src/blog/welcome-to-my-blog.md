---
date: 2026-12-11
title: "Research and Teaching Notes"
category: "Academic Notes"
cover: /assets/uploads/blog-cover-welcome-to-my-blog.webp
cover_alt: "An open notebook rests in a sunlit university classroom."
excerpt: "A guide to the research, retrieval, model evaluation, and teaching notes on this site."
external_url: ""
draft: false
topics: [ResearchNotes, Teaching, Reproducibility]
---

I use this space to record the decisions behind my work in machine learning and information retrieval. The notes start with a practical question, then explain how I would check the answer. They include examples from coursework, teaching, and research.

## Start with a path that matches your interests

For information retrieval, the [dual-engine search project](/blog/designing-dual-engine-document-search/) describes how to compare exact keyword matching, semantic retrieval, and evidence cited in generated answers. For natural language processing, the [Persian question-answering note](/blog/evaluating-persian-question-answering/) uses a simple example to show why Exact Match and F1 give different signals.

If you are reading my work from a research perspective, start with the [thesis evaluation note](/blog/evaluating-peptide-hla-binding/). It discusses how an independent evaluation supports a result without making claims beyond the measured task. The [glioma grading note](/blog/evaluating-glioma-grading-models/) explores related questions about validation and reporting.

## What I try to show in project notes

A useful note should identify the task, the assumptions about the data, and the limitations of the evaluation. For a teaching project, this can mean publishing the grading criteria and a small set of expected failure cases. For a benchmark, it can mean showing a table of split sizes and explaining model-selection decisions.

I’m also interested in making assignments easier to reproduce. A short setup section, a small runnable example, and a clear definition of success help students spend their time on the underlying idea. The [reproducibility checklist](/blog/another-external-article/) gathers the checks I look for in a small project.
