var e=`---
title: "SSoC ’25 Week 11 Update by Muhammad Haroon"
excerpt: "Test the changes and document the entire process."
category: "DEVELOPER NEWS"
date: "2025-08-17"
slug: "2025-08-17-ssoc-25-MuhammadHaroon-week11"
author: "@/constants/MarkdownFiles/authors/muhammad-haroon.md"
tags: "ssoc25,sugarlabs,week11,GenAI,MusicBlocks,Music"
image: "assets/Images/GSOC.webp"
---

<!-- markdownlint-disable -->

# Week 11 Progress Report by Muhammad Haroon

**Project:** [Generative AI Instrument Sample Generation for Music Blocks](https://github.com/sugarlabs/GSoC/blob/master/Ideas-2025.md#Generative-AI-Instrument-Sample-Generation-for-Music-Blocks)  
**Mentors:** [Walter Bender](https://github.com/walterbender), [Sumit Srivastava](https://github.com/sum2it)  
**Assisting Mentors:** [Devin Ulibarri](https://github.com/pikurasa)  
**Reporting Period:** 2025-08-11 - 2025-08-17

---

## Goals for This Week

- **Goal 1:** Test the changes and document the entire process.

---

## This Week's Achievements

1. **Test the changes**
    - I tested the changes and discovered a few bugs, which I then fixed.

2. **Create a Dockerfile for backend**
    - I successfully created the Dockerfile of the backend. It was designed so that users or anyone trying to test the backend locally can have a smooth experience without having to manage the dependencies.

3. **Document the code**
    - I completed the documentation of the backend code, wrote the Developer Guide of AI Sample Generation and Audio Trimmer feature in Music Blocks.
    - The User Guide is yet to be written. After discussing with my mentor, we decided to wait until another contributor finishes her work, as she would also be modifying the Sampler Widget UI. Once it is completed, I will write the User Guide.

---

## Key Learnings

- I learned about Docker, including how to write a Dockerfile.

---

## Next Week's Roadmap

- Deploy the backend on AWS.
- Write a detailed blog post summarizing everything I have done during my 12-week internship.

---

## Resources & References
- **Frontend Code** https://github.com/sugarlabs/musicblocks/pull/4740
- **Backend Code** https://github.com/haroon10725/AI-Sample-Generation-Backend
- **Developer Guide** https://github.com/sugarlabs/musicblocks/pull/4754

---

## Acknowledgments

Thank you to my mentors, the Sugar Labs community, and fellow GSoC contributors for ongoing support.

---`;export{e as default};