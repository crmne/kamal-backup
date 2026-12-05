---
layout: home
title: kamal-backup
markdown_styles: false
seo:
  title: "kamal-backup: Postgres, MySQL and SQLite backups for Kamal"
  full_title: true
  share_title: "kamal-backup: Rails backups in one Kamal accessory"
  share_description: "Encrypted Rails backups on a schedule, from one Kamal accessory: PostgreSQL, MySQL or SQLite, Active Storage files, and restore drills."
description: "Scheduled, encrypted backups for Rails apps on Kamal: PostgreSQL, MySQL or SQLite and Active Storage files, with restores you can rehearse."
permalink: /
hero:
  logo:
    src: /assets/images/logo.svg
    alt: ""
    width: 72
    height: 72
    size: 72
  name: "kamal-backup:"
  text: Rails backups in one Kamal accessory.
  tagline: Your database and Active Storage files, encrypted into S3 or any restic repository on a schedule, with restores you can rehearse on your laptop.
  install:
    - bundle add kamal-backup --group development
    - bundle exec kamal-backup init
---

{::nomarkdown}
{% include kamal-backup/home.html %}
{:/nomarkdown}
