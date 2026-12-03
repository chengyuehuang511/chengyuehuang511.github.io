---
layout: publications
title: "Publications"
permalink: /publications/
author_profile: false
mathjax: false
publication_videos: true
---

{% include base_path %}

<div class="publication-list">
  {% assign current_year = "" %}
  {% for publication_slug in site.data.publication_order %}
    {% assign publication_path = "/publications/" | append: publication_slug %}
    {% assign post = site.publications | where: "permalink", publication_path | first %}
    {% if post %}
      {% assign post_year = post.date | date: "%Y" %}
      {% if post_year != current_year %}
        <h2 class="publication-year" id="year-{{ post_year }}" tabindex="-1">{{ post_year }}</h2>
        {% assign current_year = post_year %}
      {% endif %}
      {% include publication-row.html post=post %}
    {% endif %}
  {% endfor %}
</div>
