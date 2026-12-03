---
title: "OCELOT: Object-Centric Motion as a Vision-Language Planning Interface for Zero-Shot Robot Manipulation"
collection: publications
permalink: /publications/ocelot
excerpt: 'OCELOT learns object-centric 3D motion from video without action labels and uses kinematics and optimization to turn its predictions into zero-shot robot manipulation.'
# Listing date follows the CV revision; no public release date yet.
date: 2026-11-19
venue: 'In submission'
projecturl: 'https://ocelot-robot.github.io/'
authors: 'Mellon M. Zhang*, <strong>Chengyue Huang*</strong>, Zhang Xi-Jia, Shivam Aarya, Sunayna Singh, Zsolt Kira, Glen Chou, Richard Cheng'
header:
  crop_position: "right center"
  full_figure: full/ocelot.png
  thumbnail_large: thumbnails/ocelot-large.webp
  thumbnail_large_width: 1600
  thumbnail_large_height: 625
  thumbnail: thumbnails/ocelot.webp
  teaser: ocelot-teaser.png
---

![OCELOT learns object motion from video and maps predicted trajectories to robot actions.](/images/ocelot-teaser.png)

Given an image and a language instruction, OCELOT selects task-relevant object points and predicts their future metric 3D trajectories. It learns from human, robot, and simulated videos without action labels, then grounds the predicted object motion in robot actions through kinematics and optimization. This separates visual task reasoning from embodiment-specific control and enables zero-shot manipulation in simulation and on real robots.
