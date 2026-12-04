var e=`---
title: "GSoC '26 Week 04 Update by Dev"
excerpt: "Transforming the Journal and Control Panel to GTK4 using modern list models and FlowBox layouts."
category: "DEVELOPER NEWS"
date: "2026-06-20"
slug: "2026-06-20-gsoc-26-dev-week04"
author: "@/constants/MarkdownFiles/authors/dev.md"
tags: "gsoc26,sugarlabs,week04,dev,gtk4-port"
image: "assets/Images/GSOC.webp"
---

<!-- markdownlint-disable -->

# Week 04 Progress Report by Dev

**Project:** [GTK4 Transition Part 2: Sugar Shell](https://github.com/sugarlabs/GSoC/blob/master/Ideas-2026.md#gtk4-transition-part-2-sugar-shell)  
**Mentors:** [Krish Pandya](https://github.com/MostlyKIGuess), [Ibiam Chihurumnaya](https://github.com/chimosky)  
**Assisting Mentors:** [Walter Bender](https://github.com/walterbender), [Juan Pablo Ugarte](https://github.com/xjuan)  
**Organization:** [Sugar Labs](https://sugarlabs.org)  
**Reporting Period:** 2026-06-14 - 2026-06-20  

---

Hello everyone! 👋

After wrapping up Week 3 where I finally got the Sugar Shell's Home Screen rendering on Wayland, the next logical step was tackling the two heaviest parts of the shell: the Journal (the central file and metadata manager) and the Control Panel (which handles all user preferences and system settings). 

This week was a massive step up in difficulty. Porting these sections meant rewriting core database-to-UI bindings and dealing with strict Wayland compositor constraints. I had to spend a lot of time debugging PyGObject memory issues and restructuring layouts that crashed the shell instantly on startup.

---

## Goals for This Week

- **Goal 1:** Modernize the Journal component, replacing deprecated GTK3 layouts with GTK4 architectures.
- **Goal 2:** Migrate the floating toolbars and action menus in the Journal to work under Wayland.
- **Goal 3:** Systematically port all Control Panel modules (Network, Language, Keyboard, Backup, etc.) to GTK4.

---

## This Week's Achievements

1. **Porting the Journal Core and Layouts**  
   - The Journal is the backbone of Sugar where all user activities and files are stored. I removed the deprecated \`Gtk.IconView\` grid and replaced it with \`Gtk.FlowBox\` to enable responsive sorting. I also updated the action palettes to use \`Gtk.PopoverMenu\`.
   - **Commits:** [Port Journal core views and lists](https://github.com/sugarlabs/sugar/pull/1106/commits/8a14abe5050a4e75000dc223defdd5a0f2d8de29), [Port Journal models and action palettes](https://github.com/sugarlabs/sugar/pull/1106/commits/3f948cd3b6631653915cc35cb49096b34cce2c2f), [Migrate Journal toolbars and search entries](https://github.com/sugarlabs/sugar/pull/1106/commits/ab3272bfd1796d0e83d9fb43b5ec9fd1c816af5a)

2. **Migrating the Control Panel Modules**  
   - The Control Panel consists of independent settings modules. I migrated the settings UI for Network, Language, Keyboard, Backup, and the About sections, removing all deprecated packing constraints.
   - **Commits:** [Port network, language and keyboard settings](https://github.com/sugarlabs/sugar/pull/1106/commits/2e6d4e98f3307202e02b5d5ba64a12a33aa618ec), [Port backup and about sections](https://github.com/sugarlabs/sugar/pull/1106/commits/3f5fda3dc308213b819547984c02095a12bc986b), [Port remaining control panel modules](https://github.com/sugarlabs/sugar/pull/1106/commits/842093db1165d6b017ee6f3b159a8667ce9b3dd6)

3. **Global UI Handlers & Device Icons**  
   - I updated the global shell shortcut keys and device tray icons (such as the Battery and Network indicator widgets) to map onto the new GTK4 event controllers.
   - **Commits:** [Migrate device icons and trays](https://github.com/sugarlabs/sugar/pull/1106/commits/3f8de00f6d6346719d5ddbf35aa8cbbfe27349ba), [Port global keybinding handlers](https://github.com/sugarlabs/sugar/pull/1106/commits/e5c119224850d0ef12f9aee8de0daf7aae343990)

---

## How this looks on the UI

Here is a preview of the ported views running in the live GTK4 Wayland session:

*   **The Journal View:** The central file manager showing the list of student activities.
*   **Popover Filters:** Clicking on the toolbar filter buttons opens the new native GTK4 Popovers to sort activities by type or date.
*   **Erase Prompt Mode:** Selecting entries toggles the action bar to cleanly delete or edit files.
*   **Folder Creation:** Adding projects and categorizing files dynamically.
*   **Control Panel Sections:** Setting preferences for nickname, language, computer specs, background wallpaper, and network panels.

Here are the screenshots showing the live GTK4 Journal and Control Panel in action:

### Main Journal View
![GTK4 Journal View](/assets/Developers/Dev/week04-journal.png)

### Filter by Activity Type (Popover Menu)
![GTK4 Filter by Type Popover](/assets/Developers/Dev/week04-filter-type.png)

### Filter by Date (Popover Menu)
![GTK4 Filter by Date Popover](/assets/Developers/Dev/week04-filter-date.png)

### Erase and Edit Selection Mode
![GTK4 Erase and Edit Selection Mode](/assets/Developers/Dev/week04-erase.png)

### Projects & Folder Creation View
![GTK4 Projects View](/assets/Developers/Dev/week04-projects.png)

### Control Panel Dashboard
![GTK4 Control Panel Main View](/assets/Developers/Dev/week04-cp-main.png)

### About Me Settings
![GTK4 About Me Settings](/assets/Developers/Dev/week04-cp-aboutme.png)

### Wallpaper Background Settings
![GTK4 Wallpaper Background Settings](/assets/Developers/Dev/week04-cp-background.png)

### Language Settings
![GTK4 Language Settings](/assets/Developers/Dev/week04-cp-language.png)

### System Identity and Specs (About My Computer)
![GTK4 About my Computer](/assets/Developers/Dev/week04-cp-aboutcomputer.png)

---

## Challenges & How I Overcame Them

*   **Wrestling with the Model-View Paradigm (TreeModel vs. Gio.ListModel)**
    For an undergraduate developer, the way GTK4 handles list structures is a massive hurdle. In GTK3, widgets like \`Gtk.IconView\` used \`Gtk.ListStore\` to hold rows of data. In GTK4, \`Gtk.IconView\` is completely removed, forcing a move to \`Gtk.FlowBox\`. \`Gtk.FlowBox\` doesn't support the old list stores; it requires wrapping data in a GObject List Model (\`Gio.ListModel\`). 
    I had to rewrite how the Journal queries the metadata database and map it to a custom Python class inheriting from \`GObject.Object\` to wrap the entry properties. In PyGObject, if your reference counts or types mismatch during this wrapping, it segfaults instantly on startup without giving a traceback.

*   **Wayland Window Constraints and Popovers**
    Under X11, popup menus (like the Sugar Palettes that hover over icons) were drawn as separate top-level windows that could position themselves absolutely using screen coordinates. On Wayland, this is blocked for security. Windows have no knowledge of the global screen coordinates and cannot place themselves at arbitrary coordinates. 
    I had to port all of these old menus to the new \`Gtk.PopoverMenu\` framework. Getting the popover widgets to anchor correctly to the individual list items without getting clipped by parent containers was a major headache.

*   **PyGObject Garbage Collection of Event Controllers**
    GTK4 removed the classic signal connections on widgets (like \`button-press-event\` or \`key-press-event\`). Instead, you must instantiate Event Controllers (like \`Gtk.GestureClick\` or \`Gtk.EventControllerKey\`) and attach them to the widget.
    A silent bug I spent hours on was that the event handlers would work once and then randomly stop responding. I realized that if you don't store a persistent Python reference to the controller instance (e.g., binding it to \`self\`), Python’s garbage collector deletes it behind the scenes, disabling all click and keyboard events on that widget.

*   **Replacing Legacy Container Packing**
    GTK4 removes old packing methods like \`box.pack_start(widget, expand, fill, padding)\`. In GTK4, you can only use \`box.append(widget)\`. All spacing, expansion, and alignment constraints must be configured on the child widget itself using properties like \`margin_top\`, \`halign\`, and \`valign\`. Porting the Control Panel modules required manually auditing every single box layout to prevent the settings fields from shrinking and piling up in the corner of the screen.

---

## Key Learnings

- GTK4 \`Gtk.FlowBox\` combined with \`Gtk.ScrolledWindow\` is vastly superior in memory management and rendering speed compared to GTK3's rigid \`IconView\`.
- Event handling in GTK4 is modular. Writing custom controllers makes the code cleaner, but you must manually manage their lifecycle in Python to avoid silent garbage collection.

---

## Next Week's Roadmap

- Dive deep into the system and background services.
- Migrate the shell introduction wizard and modal dialogs.
- Port webservices and update the internal testing suite to support GTK4 environments.
- Resolve compositor launch and socket validity issues for Wayland scaling.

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

Thanks to my mentors for their patience as I untangled the deep legacy code in the Journal! Slowly but surely, the shell is starting to look natively modern.
`;export{e as default};