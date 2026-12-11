---
date: 2026-12-11
title: "Evaluating an AI Agent for Academic Tasks"
category: "AI Systems"
cover: /assets/uploads/blog-cover-agentic-ai.webp
cover_alt: "A mechanical arm selects a document from an illustrated academic evaluation desk."
excerpt: "A rubric for evaluating a course-information assistant on evidence, abstention, and reliable task completion."
external_url: ""
draft: false
topics: [AgenticAI, Evaluation, AcademicTools]
---

An academic assistant can be evaluated on a narrow, familiar task: locate a policy in a set of course documents, cite the passage, and say when the evidence is ambiguous. This task gives us expected behavior that a reviewer can check without judging whether the model sounds confident.

## Start with a bounded task

Give the assistant read-only access to a fixed set of public syllabi. Ask it to identify an assignment deadline, compare two course policies, or explain that a date cannot be found. Each test case should specify the accepted answer, the supporting passage, and whether abstention is acceptable. A retrieval-only system makes a useful baseline because its errors can be inspected directly.

## Score actions and evidence separately

An answer can be factually right while citing the wrong syllabus. Score the answer, the citation, and completion separately. Record the number of tool calls and the time taken. A case that requires one document lookup should not be indistinguishable from a slow run that repeatedly searches for the same evidence.

Build cases for conflicting sections, outdated files, missing evidence, and a question asked in an unexpected format. Repeat a subset of tests because a single execution can miss inconsistent behavior. Read disagreements and retain examples in the results report rather than relying on one overall score.

## Make the pass criteria visible

A practical rubric can require a correct answer, supporting evidence, and a clear abstention where the documents are silent. Test boundaries with fictitious examples and keep real student records outside the benchmark. For a broader approach to documenting intended use and assessing system behavior, see the [NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework).
