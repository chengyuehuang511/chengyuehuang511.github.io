---
permalink: /
title: "About me"
excerpt: "About me"
author_profile: true
hide_title: true
---

<div class="home-panel home-panel--about" markdown="1">

# About me

I am a fourth-year Ph.D. Student in the Robotics Perception and Learning Lab (RIPL) at <img src="{{ 'images/gt.png' | relative_url }}" alt="Georgia Tech logo" class="logo"> [Georgia Tech](https://ml.gatech.edu/), advised by Prof. [Zsolt Kira](https://faculty.cc.gatech.edu/~zk15/).

My research focuses on **post-training and evaluating** vision–language models (VLMs) and embodied foundation models, with an emphasis on **robustness, generalization, and reliability**. I study how these models adapt to new tasks and environments, and how to evaluate their capabilities and behavior. My interests include <span class="research-keywords">robust fine-tuning, reasoning, VLM-as-judge, robotic manipulation and planning, and agentic systems</span>.

<div class="notice--info" markdown="1">

<i class="fas fa-bullhorn" aria-hidden="true"></i> **I am actively seeking research internships for Spring and Summer 2027**, focusing on **post-training for VLMs and embodied foundation models, as well as agentic systems**. Please [get in touch](mailto:chuang475@gatech.edu) if there's a potential fit!

</div>

During Summer and Fall 2026, I was a Research Scientist Intern at <img src="{{ 'images/adobe.png' | relative_url }}" alt="Adobe logo" class="logo"> [Adobe Research](https://research.adobe.com/), working with Dr. [Kushal Kafle](https://research.adobe.com/person/kushal-kafle/) on VLM-as-Judge.

During Spring and Summer 2023, I was a Research Scientist Intern at <img src="{{ 'images/microsoft.png' | relative_url }}" alt="Microsoft logo" class="logo"> [Microsoft Research Asia](https://www.microsoft.com/en-us/research/lab/microsoft-research-asia/), working on AI4Science.

I graduated with BS in Statistics from <img src="{{ 'images/RUC.png' | relative_url }}" alt="RUC logo" class="logo"> [Renmin University of China](https://en.ruc.edu.cn). I was fortunate to work with Prof. [Hongteng Xu](https://hongtengxu.github.io/) in Structured Data Science Lab (SDSL).

You can find more details in my CV [here](https://drive.google.com/file/d/1FvLzf8ghS49VAfbjvkSiykhuq9hJTpna/view?usp=share_link).

</div>

<div class="home-panel" markdown="1">

News
------
<div class="news-scroll" markdown="1">

- [2026.05] I will be joining <img src="{{ 'images/adobe.png' | relative_url }}" alt="Adobe logo" class="logo"> [Adobe Research](https://research.adobe.com/) as a Research Scientist Intern, working with Dr. [Kushal Kafle](https://research.adobe.com/person/kushal-kafle/) on VLM-as-Judge! See you in Bay Area!
- [2026.05] [SafeManip](https://arxiv.org/abs/2605.12386) is online! The first property-driven benchmark for temporal safety evaluation in robotic manipulation.
- [2026.03] Selected as a [Qualcomm Innovation Fellowship](https://www.qualcomm.com/research/university-relations/innovation-fellowship/2026-north-america) Finalist with my amazing teammate [Mellon Zhang](https://meilongzhang.github.io)!
- [2026.02] [MAPS](https://arxiv.org/abs/2511.19878) was accepted to CVPR 2026! See you in Denver!
- [2025.06] [Mimicking or Reasoning](https://arxiv.org/abs/2506.07936) was featured on YouTube by [Discover AI](https://www.youtube.com/watch?v=VFcEanEAXJM)!
- [2025.04] I received the CVPR 2025 Travel Support Award, thanks! See you in Nashville!
- [2025.04] I passed my Qualifying Exam!
- [2025.02] [FRAMES-VQA](https://arxiv.org/abs/2505.21755) was accepted to CVPR 2025!
- [2025.01] [DiGraP](https://arxiv.org/abs/2502.15895) was accepted to ICLR 2025!
- [2023.08] I joined Georgia Institute of Technology for the Machine Learning PhD Program!

</div>

</div>

<div class="home-panel" markdown="1">

<div class="home-panel__heading">
  <h2 id="selected-publications">Selected Publications</h2>
  <a href="{{ '/publications/' | relative_url }}">View all publications</a>
</div>

<div class="selected-publications">
  {% assign selected_publications = "densecritic,ocelot,safemanip,maps,frames_vqa,digrap" | split: "," %}
  {% for selected_slug in selected_publications %}
    {% assign selected_path = "/publications/" | append: selected_slug %}
    {% assign selected_post = site.publications | where: "permalink", selected_path | first %}
    {% if selected_post %}
      {% include publication-row.html post=selected_post %}
    {% endif %}
  {% endfor %}
</div>

</div>
