---
title: "CAPEX: Efficiently Distilling Foundation Model Behavior into Deployable Robot Policies through Experience-Adaptive Reasoning"
collection: publications
permalink: /publications/capex
excerpt: 'CAPEX uses execution experience to adapt when a foundation model observes, reasons, and replans, reducing the cost of autonomously collecting demonstrations for downstream robot policies.'
date: 2026-09-26
venue: 'In submission'
paperurl: 'https://arxiv.org/abs/2609.33007'
projecturl: 'https://capex-paper.github.io/'
authors: 'Shivam Aarya, Zhang Xi-Jia, <strong>Chengyue Huang</strong>, Junhyun Kim, Huishu Xue, Hrishit Leen, Roman Yakunin, Animesh Garg, Zsolt Kira'
header:
  crop_position: "center center"
  full_figure: full/capex.png
  thumbnail_large: thumbnails/capex-large.webp
  thumbnail_large_width: 1600
  thumbnail_large_height: 1059
  thumbnail: thumbnails/capex.webp
  teaser: capex-teaser.png
---

![CAPEX adapts planning horizons using calibrated confidence and experience from past robot executions.](/images/capex-teaser.png)

CAPEX uses a multimodal foundation model as an autonomous robot demonstrator. It calibrates confidence from past execution experience to decide how much of a waypoint plan to execute before reasoning again. This reduces demonstration-collection cost while producing reusable training data for deployable robot policies.

[Download paper here.](https://arxiv.org/abs/2609.33007)
