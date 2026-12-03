---
layout: archive
title: "Publications"
permalink: /publications/
author_profile: false
wide_archive: true
mathjax: false
---

{% include base_path %}

<div class="publications-layout">

<nav class="publication-years" aria-label="Jump to publication year">
  <span>Jump to year</span>
  {% assign publications_by_date = site.publications | sort: "date" | reverse %}
  {% assign previous_nav_year = "" %}
  {% for publication in publications_by_date %}
    {% assign nav_year = publication.date | date: "%Y" %}
    {% if nav_year != previous_nav_year %}
      <a href="#year-{{ nav_year }}">{{ nav_year }}</a>
      {% assign previous_nav_year = nav_year %}
    {% endif %}
  {% endfor %}
</nav>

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

</div>
