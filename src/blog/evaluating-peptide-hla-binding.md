---
date: 2026-12-11
title: "What Makes an Evaluation Credible in Peptide–HLA Binding Prediction?"
category: "Machine Learning for Science"
cover: /assets/uploads/blog-cover-evaluating-peptide-hla-binding.webp
cover_alt: "An amber paper ribbon rests in a blue fold beside separate stacks of evaluation cards."
excerpt: "A research note from my B.Sc. thesis about independent evaluation, precision–recall, and reporting the limits of a binding-prediction result."
external_url: ""
draft: false
topics: [MachineLearning, ComputationalBiology, PrecisionRecall, ResearchMethods]
---

My B.Sc. thesis at Sharif University of Technology studied peptide–HLA binding prediction in the context of cancer research. The work led to a first-author paper with Dr. S. AmirAli Gh. Ghahramani, accepted for oral presentation at IEEE ICCKE 2026. This note focuses on how to interpret the evaluation.

## Define the measured task

The thesis evaluates how well a computational model predicts binding on labeled peptide–HLA pairs. The labels and the scope of evaluation matter when describing the result. A prediction score addresses the measured binding task. Questions about immune response or generalization to another dataset require separate evidence.

## Check that evaluation is genuinely independent

The thesis compared approaches on an independent test set with 103,865 unique pairs. For any similar benchmark, save the split rules and explain which data were used to make modeling decisions. Report the unit being counted. A count of pairs conveys different information from the number of unique peptides, alleles, or studies represented.

The mix of positive and negative examples also affects what a metric tells us. For a probability threshold, precision answers how often positive predictions are correct. Recall answers how many verified positives are recovered. Precision–recall curves summarize a range of thresholds, and the underlying class balance is useful context for comparing curves across datasets. See [Google’s guide to precision and recall](https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall).

## Put headline metrics next to their limitations

The independent comparison produced an ROC-AUC of 0.936 and AUPR of 0.938 for the proposed model. Those numbers describe that evaluation set. I would report them alongside the split, class composition, and the threshold for any precision or sensitivity figure. Comparing individual cases or subgroup results can then reveal which parts of the test set contributed most to the aggregate score.

The main lesson I took from the thesis is to make every number traceable to a task and a test set. For the full title and publication status, see the [Publications section](/#publications).
