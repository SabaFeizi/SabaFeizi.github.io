---
title: What Exact Match and F1 Reveal in Persian Question Answering
date: 2026-12-11
category: Natural Language Processing
cover: /assets/uploads/blog-cover-evaluating-persian-question-answering.webp
cover_alt: "A blue annotation bracket isolates part of a line in a notebook."
excerpt: Two evaluation metrics and a few practical checks for an extractive Persian question-answering pipeline.
external_url: ''
draft: false
topics: [PersianNLP, QuestionAnswering, ExactMatch, ModelEvaluation]
---

In extractive question answering, a model selects a span from the input passage. Exact Match counts how often the predicted answer matches a reference after normalization. Token-level F1 gives partial credit when the prediction overlaps with the reference. A difference between these scores can reveal consistent span-boundary errors that a single metric would hide.

## A five-token example

Consider the reference “دانشگاه صنعتی شریف” and a prediction that adds two words before it. Under a simple whitespace-tokenized example with no other normalization, all three reference tokens match. Precision is 3/5, recall is 3/3, and F1 is 0.75. Exact Match is zero. Reporting both scores distinguishes a partially correct span from a prediction that cannot be used as an exact answer.

The normalization rule matters. Persian text may contain variant forms of yeh and kaf, optional diacritics, inconsistent spacing, or a zero-width non-joiner. Define the normalization used for scoring and keep the original text for resolving offsets. Otherwise, a preprocessing change can alter the metric while the predicted answer stays the same.

## Verify offsets before comparing models

Take a handful of examples and map the chosen start and end token indices back to the original paragraph. Check examples containing punctuation, half-spaces, and answers close to the end of a tokenization window. Store the original characters and offsets alongside the normalized strings. The [Transformers question-answering guide](https://huggingface.co/docs/transformers/tasks/question_answering) describes how context offsets are used to map model outputs back to text.

For long passages, overlapping windows can cover the same answer several times. Report how scores from different windows are combined and how duplicates are handled. Inspect cases where a reference crosses a window boundary. If no window contains the whole answer, classify that failure separately from a model choosing the wrong span.

## Track when the model should abstain

An answerability threshold is another modeling decision. Tune it on the validation split, then freeze it before scoring the test set. Alongside Exact Match and F1, report how many questions the system answered and how many unsupported responses it produced. A stricter threshold can improve correctness among answered questions while reducing coverage. Showing both prevents a single aggregate score from hiding that trade-off.

A useful comparison table identifies the tokenizer, normalization rules, window length and stride, and threshold-selection split. Keep the same evaluation cases because differences in data preparation can otherwise look like differences in model quality. See my [PersianQA research repository](https://github.com/SabaFeizi/persianqa-research) and [archived ParsBERT and XLM-RoBERTa benchmark](https://github.com/SabaFeizi/persianqa-parsbert-xlmr).
