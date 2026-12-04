var e=`---
title: "GSoC '26 Week 05 Update by Dev"
excerpt: "Tackling the core GTK4 toolkit porting challenges, implementing embedded Casilda Wayland sockets, and fixing GObject memory lifecycle bugs."
category: "DEVELOPER NEWS"
date: "2026-06-27"
slug: "2026-06-27-gsoc-26-dev-week05"
author: "@/constants/MarkdownFiles/authors/dev.md"
tags: "gsoc26,sugarlabs,week05,dev,gtk4-port,Sugar shell"
image: "assets/Images/GSOC.webp"
---

<!-- markdownlint-disable -->

# Week 05 Progress Report by Dev

**Project:** [GTK4 Transition Part 2: Sugar Shell](https://github.com/sugarlabs/GSoC/blob/master/Ideas-2026.md#gtk4-transition-part-2-sugar-shell)  
**Mentors:** [Krish Pandya](https://github.com/MostlyKIGuess), [Ibiam Chihurumnaya](https://github.com/chimosky)  
**Assisting Mentors:** [Walter Bender](https://github.com/walterbender), [Juan Pablo Ugarte](https://github.com/xjuan)  
**Organization:** [Sugar Labs](https://sugarlabs.org)  
**Reporting Period:** 2026-06-21 - 2026-06-27  

---

## Goals for This Week

- **Goal 1:** Get the two main fixes done that were blocking the Sugar Shell GTK4 porting. The \`sugar-toolkit-gtk4\` library was already ported by the maintainers, but our usage in the shell needed specific fixes to work correctly with it.
- **Goal 2:** Hunt down and fix silent memory lifecycle crashes in the timezone settings and animator modules.
- **Goal 3:** Work out a proper mechanism to keep existing GTK3 activities running inside our new GTK4 Wayland shell window.

---

## This Week's Achievements

1. **Core Migration Progress**  
   This week I am super excited to say that the base of the Sugar Desktop and Toolkit migration is in place! A quick note on how the toolkit side works: \`sugar-toolkit-gtk4\` was already ported by the maintainers before my GSoC project started. My [PR #33](https://github.com/sugarlabs/sugar-toolkit-gtk4/pull/33) covers specific fixes that our shell's usage of the toolkit required. On the shell side, [PR #1106](https://github.com/sugarlabs/sugar/pull/1106) gets the full base migration done. That said, there are still quite a few bugs and a good amount of polish needed. I'll also be needing help from the maintainers for reviews and testing before any of this can land.

2. **Getting GTK3 Activities to Run Inside our GTK4 Shell**  
   One of the trickiest parts of this week was figuring out how existing GTK3 activities (which are completely separate projects installed on the system) can still run inside our new GTK4 window.

   In GTK3, the shell used X11 Window IDs to embed activity windows directly using \`get_xid()\`. On our Wayland-based GTK4 shell, that approach is gone entirely. So I dug into how Casilda handles this.

   The way it works now: the shell starts an embedded Wayland compositor directly inside its \`Gtk.Stack\` using \`self.compositor = Casilda.Compositor(socket="wayland-sugar")\`. Then in \`main.py\`, before spawning any activity, the shell sets \`os.environ["WAYLAND_DISPLAY"] = "wayland-sugar"\`. Any GTK3 activity launched after this connects to the Casilda socket automatically and its surfaces render inside the shell layout.

   Worth being clear here though: this does not mean all GTK3 activities will work out of the box. GTK3 does have a Wayland backend, but many Sugar activities were written with X11-specific assumptions. Activities that directly call \`get_xid()\`, use \`XEmbed\`, or access \`Gdk.X11Window\` APIs will still fail on native Wayland. What Casilda gives us is a solid foundation. Standard GTK3 activities that stay within normal GTK3 APIs should connect and render fine through it. The ones with X11 dependencies will need to be identified and either ported or handled separately.

   And even beyond GTK3: when individual activities are eventually ported to GTK4, the shell will need updates too. Right now \`shell.py\` tracks activity windows through Casilda surface events and manages their lifecycle in \`_window_added_cb\` and \`_window_removed_cb\`. A GTK4 activity surfaces differently compared to a GTK3 one, so how the compositor signals those events and how the shell registers and switches between windows will need revisiting. The base is in place, but there is real work ahead.

3. **Custom Frame Autohide Controller**  
   The sliding border panels, the Frame, previously relied on X11 \`DOCK\` type window hints so the window manager handled their show and hide cycle automatically. On Wayland there is no such concept since all panels are plain widgets inside a single \`Gtk.Overlay\`. So I built a custom controller in \`frame.py\` using \`Gtk.EventControllerMotion\` and a 250ms delayed callback through \`GLib.timeout_add\` to detect when the mouse leaves and gracefully dismiss the panels.

4. **Video Demonstration**  
   I recorded a walkthrough showing the panels, launch states, and overlay behavior running in the migrated GTK4 environment:  
   [Watch the Demonstration Video Here](https://drive.google.com/file/d/1ve6i8GibZrPNkkQhHc90Q4rVeXXUbjIt/view?usp=drive_link)

---

## Challenges & How I Overcame Them

- **Challenge:** Migrating custom widget drawing code in \`icon.py\` and toolbar wrappers. GTK3 used Cairo draw contexts directly. GTK4 deprecates that in favor of \`Gtk.Snapshot\`. My first attempt at porting the icons broke their layout completely since the old size measurement logic did not transfer.  
  **Solution:** I spent time going through the GTK4 docs to understand \`do_snapshot(self, snapshot)\`, where instead of painting you append texture and Cairo nodes to a render tree. I reworked \`icon.py\` and \`colorbutton.py\` to compute precise bounding boxes before appending nodes, which got the icon proportions correct.

- **Challenge:** Random silent segfaults when selecting a timezone in the preferences panel. No Python traceback, nothing. Just a freeze or crash.  
  **Solution:** After a lot of digging I found that the old code passed a raw \`Gtk.TreeIter\` into a \`GLib.timeout_add\` callback. \`Gtk.TreeIter\` is a boxed C structure in GTK4. By the time the timeout fired, Python had garbage-collected the wrapper, causing memory corruption at the C layer. I fixed it by extracting the actual string value (the timezone name) immediately inside the selection event and passing that safe primitive into the timeout instead. I also patched the custom \`Animator\` class to guard its tick callbacks with a running state check to stop infinite animation loops.

---

## Key Learnings

- Understanding how an embedded Wayland compositor works inside a GTK4 widget tree using **Casilda** was a big unlock this week.
- Moving from Cairo paint contexts to GTK4 **Gtk.Snapshot** render node trees is a real paradigm shift and not just a naming swap.
- GObject boxed structures do not survive Python's garbage collector between async calls. You have to pull out primitive values immediately at the point of the event.

---

## Next Week's Roadmap

- **Test, test and test!** I want to focus purely on running things end to end and squashing whatever comes up.
- Polish visual contrast and styling issues in settings widgets.
- Work through maintainer review feedback on the open PRs.

---

## Resources & References

- Sugar Shell Repository - [sugar](https://github.com/sugarlabs/sugar)
- GTK4 Toolkit Library - [sugar-toolkit-gtk4](https://github.com/sugarlabs/sugar-toolkit-gtk4)
- Documentation - [Read the Docs](https://sugar-toolkit-gtk4.readthedocs.io/en/latest/)
- GTK4 Migration Guide - [GNOME Docs](https://docs.gtk.org/gtk4/migrating-3to4.html)
- PyPI Package - [sugar-toolkit-gtk4](https://pypi.org/project/sugar-toolkit-gtk4/)
- Sugar Ext Repository - [sugar-ext](https://github.com/sugarlabs/sugar-ext)
- Casilda Compositor - [Casilda](https://gitlab.gnome.org/jpu/casilda/-/tree/main?ref_type=heads)
- Sugar Artwork Repository - [sugar-artwork](https://github.com/sugarlabs/sugar-artwork)

---

## Acknowledgments

Thanks to my mentors for all their patience and encouragement this week! Some of these bugs were deeply hidden and their support made a real difference in pushing through them.

---

`;export{e as default};