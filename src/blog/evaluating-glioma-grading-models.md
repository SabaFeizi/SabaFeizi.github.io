---
title: What to Report When Comparing Glioma Grading Models
date: 2026-12-11
category: Machine Learning for Science
cover: /assets/uploads/blog-cover-evaluating-glioma-grading-models.webp
cover_alt: "Two purple-stained slides sit near a microscope."
excerpt: Lessons from comparing classifiers on a clinical and genetic feature dataset, with an emphasis on validation and class-level results.
external_url: ''
draft: false
topics: [MachineLearning, ModelValidation, Calibration, Reproducibility]
---

In a graduate-level Machine Learning project, I compared six classifiers on a glioma grading dataset with 839 records. L2-regularized logistic regression and AdaBoost both achieved 86.9% test accuracy in that comparison. The shared headline score is a starting point for understanding how the models behave on individual grades.

## What a tied test score can hide

In a graduate-level course project, I compared six classifiers on a glioma grading dataset with 839 records. L2-regularized logistic regression and AdaBoost each reached 86.9% test accuracy in that comparison. Two classifiers can agree on the number of correct predictions while disagreeing on which grade they misclassify. A confusion matrix and per-grade precision, recall, and F1 make those differences visible.

## Match the split to the research question

Before training, check the unit of observation. If multiple rows represent the same person or another real group, split by that group so that related records do not appear on both sides of the evaluation. Where groups do not exist, document how duplicate records were checked. Record group counts and class counts per split to make the evaluation easier to audit.

Feature selection and preprocessing should be fitted on training data inside each fold. This includes scaling, imputation, and any statistical tests used to select predictors. For a comparison with substantial tuning, nested cross-validation puts hyperparameter selection in the inner loop and evaluation in the outer loop. See [scikit-learn’s nested cross-validation example](https://scikit-learn.org/stable/auto_examples/model_selection/plot_nested_cross_validation_iris.html).

## Compare probability estimates as well as labels

If a project reports predicted probabilities, compare calibration as well as classification metrics. A reliability diagram compares predicted probabilities with observed frequencies in score bins. The Brier score summarizes squared probability error, while the plot makes it easier to see where predictions are systematically overconfident or underconfident. Fit calibration on a separate split or with cross-validation so test outcomes never influence the calibration model. See [scikit-learn’s calibration guide](https://scikit-learn.org/stable/modules/calibration.html).

## Make a benchmark rerunnable

A useful repository identifies dataset provenance, the split strategy, the preprocessing pipeline, the tuning search space, and metric definitions. Keep the original course comparison separate from experiments using a different validation protocol. The [public project repository](https://github.com/SabaFeizi/glioma-grade-classification) documents the benchmark. These results describe the evaluated dataset and protocol, and evaluation on a separate cohort would answer a different research question.
