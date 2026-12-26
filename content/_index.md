---
title: e-INFRA CZ Blog
description: Frontiers of Research Computing
thumbnail:
    url: /img/capybara-clustery-grafika-m-2800x1200.webp
    author: Lukáš Hejtmánek
actions:
  get-started:
    url: "/about"
    title: "About us"
    icon: "fas users"
  contribute:
    url: "/contribution"
    title: "How to Contribute"
    icon: "fas handshake"
content_blocks:
  - _bookshop_name: hero
    heading:
      title: e-INFRA CZ Blog
      content: Frontiers of Research Computing
      width: 6
    background:
      color: primary
      subtle: true
    illustration:
      image: /img/capybara-clustery-grafika-m-2800x1200.webp
      ratio: 16x9
    width: 8
    links:
      - title: About us
        url: /about
        icon: fas users
      - title: How to Contribute
        url: /contribution
        icon: fas handshake
    orientation: horizontal
    justify: center

  - _bookshop_name: articles
    input:
      section: blog
      reverse: true
      sort: date
    hide_empty: false
    header_style: full
    more:
      title: More Posts
      link: /blog/
    padding: 0
    limit: 9
    class: border-0 card-zoom card-body-margin
---
