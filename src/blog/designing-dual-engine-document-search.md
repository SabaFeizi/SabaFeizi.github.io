---
title: Designing a Dual-Engine Document Search Project
date: 2026-12-11
category: Information Retrieval
cover: /assets/uploads/blog-cover-designing-dual-engine-document-search.webp
cover_alt: "Two contrasting library aisles converge on a single book."
excerpt: A project brief for Modern Information Retrieval that combines lexical search, semantic retrieval, and answers grounded in source documents.
external_url: ''
draft: false
topics: [InformationRetrieval, HybridSearch, RAG, BM25, Evaluation]
---

This final project brief for Modern Information Retrieval asks students to design a document search system for PDF and DOCX files. The architecture uses an inverted index for keyword search and a vector index for semantic search. When a document is added or deleted, the project requires both indexes to reflect the change.

## Start with a query that can fail in two ways

Imagine searching a collection of university handbooks for “DS-401 late submission policy.” The course code is an exact clue, while the rules might appear under “extensions” or “overdue assignments.” A lexical ranker such as BM25 can reward the exact course code. A dense ranker can retrieve passages with related wording. Each result list reveals a different kind of search failure.

I designed this brief for a Modern Information Retrieval course project. It asks students to compare three paths on the same corpus: TF-IDF with Rocchio feedback, BM25, and dense retrieval followed by citation-grounded generation. The results can be compared before anyone chooses to combine the rankings.

## Give both indexes a shared document lifecycle

For a PDF or DOCX upload, extract text, assign the document a stable ID, and record the source location of each chunk. Both indexes should refer to the same document version. On deletion, remove that version from both indexes and verify that it disappears from search results. A simple acceptance test uploads a known passage, finds it with keyword and vector queries, deletes it, then repeats the queries. Also test what happens if one indexing step fails and is retried.

## Try rank fusion as an extension

An optional extension is to run BM25 and dense retrieval in parallel, then combine their ranked lists with reciprocal rank fusion (RRF). RRF scores each result by adding contributions based on its position in each list, avoiding a direct comparison between BM25 scores and vector similarity scores. If a passage ranks second in one list and fourth in another, both ranks contribute. Use a shared result ID when deduplicating near-identical passages. [Microsoft’s RRF documentation](https://learn.microsoft.com/en-us/azure/search/hybrid-search-ranking)

## Evaluate retrieval and citations separately

Build a small query set with exact identifiers, paraphrases, ambiguous terms, and questions for which the corpus contains no answer. For each query, mark relevant passages before tuning. Compare recall at k for finding useful evidence and nDCG at k for ordering the judged results. Record the number of retrieved chunks and query latency so a gain in relevance has an interpretable cost.

For generated answers, inspect whether each factual sentence is supported by its citation. Log failures as missing evidence, incorrect ranking, unsupported synthesis, or a broken location reference. A system that finds the right document but cites an unrelated paragraph still has work to do. Include a few representative cases with the aggregate numbers so a reader can reproduce the evaluation.
