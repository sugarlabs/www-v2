var e=`---
title: "GSoC '26 Week 02 Update by Dev"
excerpt: "A major milestone! Successfully rendering the GTK4 UI and squashing PyGObject migration bugs on the Intro Window."
category: "DEVELOPER NEWS"
date: "2026-06-06"
slug: "2026-06-06-gsoc-26-dev-week02"
author: "@/constants/MarkdownFiles/authors/dev.md"
tags: "gsoc26,sugarlabs,week02,dev,gtk4-port"
image: "assets/Images/GSOC.webp"
---

<!-- markdownlint-disable -->

# Week 02 Progress Report by Dev

**Project:** [GTK4 Transition Part 2: Sugar Shell](https://github.com/sugarlabs/GSoC/blob/master/Ideas-2026.md#gtk4-transition-part-2-sugar-shell)  
**Mentors:** [Krish Pandya](https://github.com/MostlyKIGuess), [Ibiam Chihurumnaya](https://github.com/chimosky)  
**Assisting Mentors:** [Walter Bender](https://github.com/walterbender), [Juan Pablo Ugarte](https://github.com/xjuan)  
**Organization:** [Sugar Labs](https://sugarlabs.org)  
**Reporting Period:** 2026-05-31 - 2026-06-06  

---

## Goals for This Week

- **Goal 1:** Push past the initial namespace conflicts and render the actual Sugar Shell UI using GTK4.
- **Goal 2:** Debug and resolve the Python TypeError and AttributeError tracebacks thrown by PyGObject during the Gtk.ApplicationWindow layout lifecycle.
- **Goal 3:** Investigate the underlying D-Bus integration crashes occurring after the UI maps.

---

## This Week's Achievements

1. **Rendering the GTK4 UI!**  
   - This was a massive win for the week! After untangling the module imports and fixing a few critical callback signatures in the mainloop, I finally got the Sugar Shell Intro Window to render in full screen purely using GTK4. Seeing those icons pop up natively without GTK3 dependencies was incredibly rewarding.

<div style="display: flex; gap: 20px; justify-content: center; margin-top: 20px; flex-wrap: wrap;">
  <img src="/assets/Developers/Dev/intro1.png" alt="Sugar Shell Intro Window - Color Selection" style="max-width: 45%; min-width: 300px; height: auto; border-radius: 8px; box-shadow: 0 4px 8px rgba(0,0,0,0.1);" />
  <img src="/assets/Developers/Dev/intro2.png" alt="Sugar Shell Intro Window - Grade Selection" style="max-width: 45%; min-width: 300px; height: auto; border-radius: 8px; box-shadow: 0 4px 8px rgba(0,0,0,0.1);" />
</div>

2. **Squashing PyGObject Layout Bugs**  
   - The automated migration left behind several GTK3 paradigms that don't fly in GTK4. I constantly overwrote my Debian sugar files directly through my sync script and ran localized tests to trace these bugs. I spent a good chunk of time manually auditing and fixing TypeErrors related to callback arguments (like window_added_cb and active_window_changed_cb) to ensure the HomeWindow initializes smoothly. Whenever I hit a gap in the toolkit, I turned to the official GTK4 migration docs and patched the widget logic naturally.

3. **Hunting Down the D-Bus Segfaults**  
   - With the UI rendering, the next boss fight appeared: random Segmentation faults triggered right after HomeWindow initialization. I've narrowed it down to the dbus-python mainloop hooks clashing with GTK4 while trying to establish Telepathy (Gabble/Salut) accounts. I've enabled python's fault handler to grab the C-level traces and am actively debugging this.

---

## Challenges & How I Overcame Them

- **Challenge:** Tracking down silent segmentation faults and adapting to the completely changed GTK4 Drag and Drop (DND) API.  
  **Solution:** I enabled Python's native fault handler module inside the sugar entry point to catch the exact C-level PyGObject execution frame crashing during the DBus asynchronous replies. For the DND issues, I started porting the FavoritesView icons to use the new Gtk.DragSource event controllers, though I temporarily bypassed them to isolate the D-Bus segfaults.

---

## Key Learnings

- Porting from GTK3 to GTK4 is not just about replacing API calls; it's about fundamentally rethinking how widgets claim focus, handle events, and allocate their children.
- Python-DBus integration in GTK4 can be highly unstable if callbacks aren't explicitly managed on the correct thread/idle loop.

---

## Next Week's Roadmap

- Completely resolve the Telepathy D-Bus segmentation faults to stabilize the Intro Window.
- Finish porting the Drag and Drop features using the new Gtk.DragSource and Gtk.DropTarget APIs.
- Ensure the ViewToolbar filtering (the search bar on the intro window) works flawlessly with the GTK4 layout.

---

## Resources & References

- GTK4 Toolkit Library - [sugar-toolkit-gtk4](https://github.com/sugarlabs/sugar-toolkit-gtk4)
- Documentation - [Read the Docs](https://sugar-toolkit-gtk4.readthedocs.io/en/latest/)
- GTK4 Migration Guide - [GNOME Docs](https://docs.gtk.org/gtk4/migrating-3to4.html)
- PyPI Package - [sugar-toolkit-gtk4](https://pypi.org/project/sugar-toolkit-gtk4/)

---

## Acknowledgments

Huge shoutout to the Sugar Labs community and my mentors. Debugging GTK4 C-level crashes is intense, but the support keeps me moving forward!
`;export{e as default};