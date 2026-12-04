var e=`---
title: "GSoC '26 Week 01 Update by Dev"
excerpt: "Setting up the GTK4 environment, tracing Casilda dependencies, and discussing the SugarExt namespace hurdles."
category: "DEVELOPER NEWS"
date: "2026-06-02"
slug: "2026-06-02-gsoc-26-dev-week01"
author: "@/constants/MarkdownFiles/authors/dev.md"
tags: "gsoc26,sugarlabs,week01,dev,gtk4-migration"
image: "assets/Images/GSOC.webp"
---

<!-- markdownlint-disable -->

# Week 01 Progress Report by Dev

*Hey guys! This week's blog is just a little bit late as I got stuck deep in the trenches of GTK4 migration crashes and setting up the environment, but I'm super excited to share what I've accomplished!*

**Project:** [GTK4 Transition Part 2: Sugar Shell](https://github.com/sugarlabs/GSoC/blob/master/Ideas-2026.md#gtk4-transition-part-2-sugar-shell)  
**Mentors:** [Krish Pandya](https://github.com/MostlyKIGuess), [Ibiam Chihurumnaya](https://github.com/chimosky)  
**Assisting Mentors:** [Walter Bender](https://github.com/walterbender), [Juan Pablo Ugarte](https://github.com/xjuan)  
**Organization:** [Sugar Labs](https://sugarlabs.org)  
**Reporting Period:** 2026-05-25 - 2026-05-31  

---

## Goals for This Week

- **Goal 1:** Set up the local Debian environment using [Sugar Live Build](https://github.com/sugarlabs/sugar/blob/master/docs/development-environment.md#sugar-live-build) for testing the current gtk4-port branch with sugar-toolkit-gtk4.
- **Goal 2:** Resolve initial Casilda dependencies and startup blockers to get the shell initialization running.
- **Goal 3:** Discuss and align with my mentors on the approach for migrating the SugarExt functionality which currently pulls in GTK3.

---

## This Week's Achievements

1. **Environment Setup & Casilda Tracing**  
   - I started by setting up my Debian 13 VM and installing the required GTK4 toolkits to trace the startup issues. To speed up my workflow, I wrote a script to sync and overwrite the Python files directly into my Debian system's dist-packages directory. This lets me rapidly test changes without rebuilding everything from scratch!
   - I ran into an initial blocker regarding Casilda. Casilda 0.1 was installed on Debian, but shell.py required version 1.0. I discovered that [Casilda](https://gitlab.gnome.org/jpu/casilda/-/tree/main?ref_type=heads) wasn't packaged for Debian 13 and had to be compiled from source. I patched this mismatch locally to proceed with testing the core startup flow.

2. **Uncovering the SugarExt Namespace Mismatch**  
   - The major challenge this week was tracking down an import error requiring GTK 3.0 when 4.0 was already loaded. 
   - Through careful debugging and reading through the official docs, I found that jarabe imports [SugarExt](https://github.com/sugarlabs/sugar-ext), but the available typelib is SugarExt-1.0 which pulls in GTK3! Since the shell already loads GTK4, they conflict. I've documented this and initiated a discussion with my mentors on whether SugarExt functionality should be ported as part of the shell migration or replaced entirely.

---

## Challenges & How I Overcame Them

- **Challenge:** The shell refused to launch due to conflicting GTK versions imported by dependencies, specifically SugarExt and test modules pulling in legacy GTK3 elements.  
  **Solution:** I broke down the import chain to identify the exact modules causing the conflict. Rather than just patching them out blindly, I've presented these blockers to my mentors so we can align on a structural fix for the namespace mismatches.

---

## Key Learnings

- Gained deep familiarity with the Sugar Shell's initialization sequence and PyGObject introspection namespace restrictions.
- Learned the importance of verifying dependency typelibs when migrating major UI framework versions.

---

## Next Week's Roadmap

- Start resolving or bypassing the SugarExt namespace blockers so the GTK4 shell can proceed further in the boot sequence.
- Aim to successfully render the Home Screen UI entirely with GTK4!
- Begin debugging any subsequent crashes or D-Bus issues that arise once the UI starts mapping.

---

## Resources & References

- GTK4 Toolkit Library - [sugar-toolkit-gtk4](https://github.com/sugarlabs/sugar-toolkit-gtk4)
- Documentation - [Read the Docs](https://sugar-toolkit-gtk4.readthedocs.io/en/latest/)
- GTK4 Migration Guide - [GNOME Docs](https://docs.gtk.org/gtk4/migrating-3to4.html)
- PyPI Package - [sugar-toolkit-gtk4](https://pypi.org/project/sugar-toolkit-gtk4/)

---

## Acknowledgments

Thank you to my mentors for the quick guidance on the Casilda source installation and the Sugar Labs community for their amazing support as I kick off this project!
`;export{e as default};