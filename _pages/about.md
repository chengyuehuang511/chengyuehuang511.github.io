---
permalink: /
title: "About me"
excerpt: "About me"
author_profile: true
hide_title: true
mathjax: false
---

<div class="home-panel home-panel--about" markdown="1">

# About me

I am a fourth-year Ph.D. Student in the Robotics Perception and Learning Lab (RIPL) at <img src="{{ 'images/logos/gt.webp' | relative_url }}" alt="Georgia Tech logo" class="logo"> [Georgia Tech](https://ml.gatech.edu/), advised by Prof. [Zsolt Kira](https://faculty.cc.gatech.edu/~zk15/).

My research focuses on **post-training and evaluating vision–language models (VLMs) and embodied foundation models**, with an emphasis on **robustness, generalization, and reliability**. I study how these models adapt to new tasks and environments, and how to evaluate their capabilities and behavior. My interests include <span class="research-keywords">robust fine-tuning, reasoning, VLM-as-judge, robotic manipulation and planning, and agentic systems</span>.

<div class="notice--info" markdown="1">

<i class="fas fa-bullhorn" aria-hidden="true"></i> **I am actively seeking research internships for Spring and Summer 2027**, focusing on **post-training for VLMs and embodied foundation models, as well as agentic systems**. Please [get in touch](mailto:chuang475@gatech.edu) if there's a potential fit!

You can find more details in my CV [here](https://drive.google.com/file/d/1FvLzf8ghS49VAfbjvkSiykhuq9hJTpna/view?usp=share_link).

</div>

During Summer and Fall 2026, I was a Research Scientist Intern at <img src="{{ 'images/logos/adobe.webp' | relative_url }}" alt="Adobe logo" class="logo"> [Adobe Research](https://research.adobe.com/), working with Dr. [Kushal Kafle](https://research.adobe.com/person/kushal-kafle/) on VLM-as-Judge.

During Spring and Summer 2023, I was a Research Scientist Intern at <img src="{{ 'images/logos/microsoft.webp' | relative_url }}" alt="Microsoft logo" class="logo"> [Microsoft Research Asia](https://www.microsoft.com/en-us/research/lab/microsoft-research-asia/), working on AI4Science.

I graduated with BS in Statistics from <img src="{{ 'images/logos/RUC.webp' | relative_url }}" alt="RUC logo" class="logo"> [Renmin University of China](https://en.ruc.edu.cn). I was fortunate to work with Prof. [Hongteng Xu](https://hongtengxu.github.io/) in Structured Data Science Lab (SDSL).

</div>

<div class="home-panel" markdown="1">

News
------
<div class="news-timeline">
  {% include news.html %}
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

{% if site.visitor_map_enabled %}
<div class="homepage-visitors" aria-label="Visitor map">
  {% include visitor-map.html show_map=true %}
</div>
{% endif %}
