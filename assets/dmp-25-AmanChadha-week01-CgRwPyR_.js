var e=`---\r
title: "DMP ’25 Week 01 Update by Aman Chadha"\r
excerpt: "Working on a RAG model for Music Blocks core files to enhance context-aware retrieval"\r
category: "DEVELOPER NEWS"\r
date: "2025-06-09"\r
slug: "2025-06-09-dmp-25-aman-week01"\r
author: "@/constants/MarkdownFiles/authors/aman-chadha.md"\r
description: "DMP '25 Contributor working on retrieval-augmented generation for Music Blocks"\r
tags: "dmp25,musicblocks,rag,week01"\r
image: "assets/Images/c4gt_DMP.webp"\r
---\r
\r
<!--markdownlint-disable-->\r
\r
# Week 01 Progress Report by Aman Chadha\r
\r
**Project:** [JS Internationalization with AI Translation Support](https://github.com/sugarlabs/musicblocks/pull/4459)  \r
\r
**Mentors:** [Walter Bender](https://github.com/walterbender)\r
\r
**Reporting Period:** 2025-06-02 - 2025-06-08\r
\r
---\r
\r
## Goals for This Week\r
\r
- Develop a Retrieval-Augmented Generation (RAG) model using the core files of Music Blocks to provide context-aware responses.\r
- Collect and parse .po files, extracting msgid and msgstr pairs along with comments showing usage in source files.\r
- Use AST parsing (with Babel) to gather metadata chunks from source files to improve retrieval relevance.\r
\r
---\r
\r
## This Week’s Achievements\r
\r
1. **RAG Model Development**  \r
   - Started working on building a RAG model focused on the core Music Blocks files. This aims to give the model context about what Music Blocks is and how it functions, improving answer relevance.\r
   \r
2. **Metadata Extraction from .po Files**  \r
   - Successfully collected msgid and msgstr pairs from translation files.\r
   - Parsed comments above the translations to identify which files use each msgstr.\r
   \r
3. **AST Parsing and Chunking**  \r
   - Used Babel to parse Music Blocks source files and extract relevant code chunks.\r
   - Stored these chunks with their associated metadata to enable better context retrieval during RAG.\r
\r
---\r
\r
## Challenges & How I Overcame Them\r
\r
- **Challenge:** Parsing complex .po files with varied comment styles and ensuring correct association of usage metadata.  \r
  **Solution:** Created robust parsing scripts to handle different comment formats and verified chunk associations manually on sample files.\r
\r
- **Challenge:** Extracting meaningful code chunks via AST parsing while maintaining useful granularity.  \r
  **Solution:** Experimented with different AST traversal strategies and filters to optimize chunk size for retrieval.\r
\r
---\r
\r
## Key Learnings\r
\r
- Gained deeper understanding of the internals of Music Blocks core files and their translation system.\r
- Improved skills with Babel AST parsing and metadata extraction techniques.\r
- Learned the importance of detailed metadata in enhancing RAG model retrieval accuracy.\r
\r
---\r
\r
## Next Week’s Roadmap\r
\r
- Build a demo to showcase the RAG model's ability to answer Music Blocks-related queries with context from core files.\r
- Begin integrating metadata-enriched .po file chunks into the RAG database for improved translation string retrieval.\r
- Optimize chunking and metadata tagging strategy based on initial demo feedback.\r
\r
---\r
\r
## Resources & References\r
\r
- **Music Blocks Repository:** [github.com/your-org/musicblocks](https://github.com/your-org/musicblocks)  \r
- **Babel AST Docs:** https://babeljs.io/docs/en/babel-parser  \r
- **RAG Model Concepts:** https://arxiv.org/abs/2005.11401  \r
\r
---\r
\r
## Acknowledgments\r
\r
Thanks to my mentors and the DMP community for their guidance and support throughout this work.\r
\r
---\r
\r
## Connect with Me\r
\r
- GitHub: [@aman-chadha](https://github.com/ac-mmi)  \r
- Gmail: [aman.chadha.mmi@gmail.com](mailto:aman.chadha.mmi@gmail.com)  \r
\r
---\r
`;export{e as default};