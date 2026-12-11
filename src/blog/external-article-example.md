---
date: 2026-12-11
title: "How to Spot Data Leakage Before Trusting a Score"
category: "Machine Learning Evaluation"
cover: /assets/uploads/blog-cover-external-article-example.webp
cover_alt: "A bright token crosses a partition between two groups of shapes."
excerpt: "Examples of how preprocessing, repeated records, and threshold tuning can accidentally bias a benchmark."
external_url: ""
draft: false
topics: [DataLeakage, CrossValidation, ModelEvaluation]
---

When a validation score seems unusually high, I first ask what information crossed the split. Leakage can enter through features, preprocessing, or decisions made after looking at the final results. The same logic applies to classroom benchmarks and research projects.

## Work out what a model would know at prediction time

Imagine an assignment classifier trained to predict late submissions. A feature recorded only after the deadline tells the model part of the answer. To audit features, write down when each field becomes available and whether that timing matches the intended task. Check columns carefully when data comes from a final export that includes outcomes as well as inputs.

## Keep preprocessing inside the split

Fit scaling, imputation, feature selection, and any learned transforms using training data only. Apply the fitted transforms to validation or test data without learning from those rows. A pipeline makes this easier because each cross-validation fold fits its own preprocessing. [Scikit-learn’s guide to common pitfalls](https://scikit-learn.org/stable/common_pitfalls.html) includes a concrete feature-selection example.

## Look for reused observations

If related examples can share a group, such as multiple rows from the same source document, split by the relevant group. Otherwise, a model may see a near-copy of a test example during training. For time-dependent data, consider whether the validation setup should train on earlier records and evaluate on later ones.

Place threshold selection, model selection, and other tuning on the validation side of the boundary. Treat the final test set as a record of evaluation, with a fixed metric and a declared test protocol. When reporting results, include the split strategy and a short explanation of which decisions were frozen before the test run.
