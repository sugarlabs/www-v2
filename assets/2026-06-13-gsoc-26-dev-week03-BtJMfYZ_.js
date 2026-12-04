var e=`---
title: "GSoC '26 Week 03 Update by Dev"
excerpt: "Setting up a reliable GTK4 environment on Debian and bringing the core Sugar Desktop (Home, Frame, and Activities) to life with new styling."
category: "DEVELOPER NEWS"
date: "2026-06-13"
slug: "2026-06-13-gsoc-26-dev-week03"
author: "@/constants/MarkdownFiles/authors/dev.md"
tags: "gsoc26,sugarlabs,week03,dev,gtk4-port"
image: "assets/Images/GSOC.webp"
---

<!-- markdownlint-disable -->

# Week 03 Progress Report by Dev

**Project:** [GTK4 Transition Part 2: Sugar Shell](https://github.com/sugarlabs/GSoC/blob/master/Ideas-2026.md#gtk4-transition-part-2-sugar-shell)  
**Mentors:** [Krish Pandya](https://github.com/MostlyKIGuess), [Ibiam Chihurumnaya](https://github.com/chimosky)  
**Assisting Mentors:** [Walter Bender](https://github.com/walterbender), [Juan Pablo Ugarte](https://github.com/xjuan)  
**Organization:** [Sugar Labs](https://sugarlabs.org)  
**Reporting Period:** 2026-06-07 - 2026-06-13  

---

Hello everyone! 👋 

As I mentioned in my previous blogs, the initial setup where we were just copying and replacing python files directly wasn't very reliable for a full GTK4 port. To test things properly without crashing our main system, I spent time configuring a fresh Debian Virtual Machine (VM). Since we are also targeting the Wayland display server, I set up the environment alongside the new [Casilda](https://gitlab.gnome.org/jpu/casilda/-/tree/main?ref_type=heads) compositor.

## The New GTK4 Setup Methodology

To successfully run and test the new GTK4 Sugar Shell, you need to install several system dependencies first. On a Debian-based system, you can install them in one command:

\`\`\`bash
sudo apt install mutter meson ninja-build gcc libgirepository1.0-dev libgtk-4-dev python3-gi python3-gi-cairo gir1.2-gtk-4.0 librsvg2-dev python3-dbus gstreamer1.0-plugins-good network-manager telepathy-mission-control-5 upower
\`\`\`

You also need to clone the related [sugar-toolkit-gtk4](https://github.com/sugarlabs/sugar-toolkit-gtk4) repository, and the [sugar-ext](https://github.com/sugarlabs/sugar-ext) repository alongside the main \`sugar\` shell in your workspace (e.g., \`<your-workspace-path>\`).

Since the main upstream \`sugar\` repository is still running on GTK3 by default, you must switch to the GTK4 migration branch to run the GTK4 version. You can fetch and check out the PR branch directly:

\`\`\`bash
# Clone the sugar repository
git clone https://github.com/sugarlabs/sugar
cd sugar

# Fetch the PR branch and switch to it
git fetch origin pull/1106/head:gtk4-migration-structured
git checkout gtk4-migration-structured
\`\`\`

Next, build and install the sugar-ext library using meson so that the GObject Introspection typelibs are available:

\`\`\`bash
cd ../sugar-ext
meson setup builddir
meson compile -C builddir
sudo meson install -C builddir
\`\`\`

Once installed, you can compile the GSettings schemas for the shell and run the shell directly from the source tree using these commands:

\`\`\`bash
# Define your root workspace path where the repositories are cloned
WORKSPACE="/path/to/your/workspace"

# Compile the GSettings schemas
glib-compile-schemas $WORKSPACE/sugar/data/

# Export paths for GObject Introspection typelibs and libraries
export GI_TYPELIB_PATH=/usr/local/lib/x86_64-linux-gnu/girepository-1.0:/usr/lib/x86_64-linux-gnu/girepository-1.0:$GI_TYPELIB_PATH
export LD_LIBRARY_PATH=/usr/local/lib/x86_64-linux-gnu:/usr/lib/x86_64-linux-gnu:$LD_LIBRARY_PATH

# Point PYTHONPATH to local directories of sugar and sugar-toolkit-gtk4
export PYTHONPATH=$WORKSPACE/sugar/src:$WORKSPACE/sugar-toolkit-gtk4/src

# Set up data directories, window and display settings
export XDG_DATA_DIRS=$WORKSPACE/sugar/data:$XDG_DATA_DIRS
export GTK_A11Y=none
export DISPLAY=:0
export SUGAR_SCALING=72

# Run the shell (ensuring WAYLAND_DISPLAY points to your active compositor session)
# export WAYLAND_DISPLAY=wayland-0
cd $WORKSPACE/sugar
python3 src/jarabe/main.py
\`\`\`

---

## Goals for This Week

- **Goal 1:** Establish the reliable testing environment mentioned above.
- **Goal 2:** Port the underlying base systems so the application actually boots.
- **Goal 3:** Migrate the core visual layout systems (Desktop, Frame, and CSS Styling) to GTK4.

---

## This Week's Achievements

I am thrilled to share that the main desktop UI is finally rendering! Here's how I divided the work across the first 8 commits of my PR:

1. **Porting the Build System and Core Models**
   - Before any UI could show up, I updated the background scripts so that Sugar knows it's a GTK4 application running on a Wayland display.
   - **Commits:** [Port build system](https://github.com/sugarlabs/sugar/pull/1106/commits/78b7276c55f0e68f1846a327f33311e53987f429), [Port core base classes](https://github.com/sugarlabs/sugar/pull/1106/commits/485a4730dc577b57f456a01d58eab277f3b33e0b)

2. **The New Styling Engine (Sugar Artwork)**
   - Previously, all the colors, button shapes, and borders came from the legacy [sugar-artwork](https://github.com/sugarlabs/sugar-artwork) repository. I ported this styling into a brand new GTK4 \`sugar.css\` file. Now, when you look at the screen, all the buttons look perfectly round, the colors match the classic Sugar theme, and the interface feels native!
   - **Commit:** [Implement GTK4 CSS stylesheet](https://github.com/sugarlabs/sugar/pull/1106/commits/63c8797a4b6b45c22b7e95f84c9cc81ee6d74ac2)

3. **Bringing the Desktop and Home Screen to Life**
   - I ported the Home Screen, which is the central view where you see the XO character surrounded by a ring of your favorite activity icons. I also ported the Activities View (the list of all installed apps) so they render correctly in the center of the screen.
   - **Commits:** [Activities & Favorites](https://github.com/sugarlabs/sugar/pull/1106/commits/8e4d4e15302acfe093f0d2977e8b19121c568496), [Home Screen](https://github.com/sugarlabs/sugar/pull/1106/commits/997e120b9e251c4c11303942a7e40b82498c8c68), [Desktop Views](https://github.com/sugarlabs/sugar/pull/1106/commits/ebf59ecd950814f3d546e584e7750a73d8f77c15)

4. **The Sugar Frame**
   - The Frame is the dark border that slides in from the edges of the screen when you push your mouse to the corners. I updated these edge trays, toolbars, and the clipboard (where your copied items sit at the bottom of the screen) to slide in smoothly using modern GTK4 animations!
   - **Commits:** [Frame Trays](https://github.com/sugarlabs/sugar/pull/1106/commits/ab9c032e88723ff83572f60978426d6b2ee12f60), [Clipboard Systems](https://github.com/sugarlabs/sugar/pull/1106/commits/802539275b670393b11bde0d0e925c81c3ef9990)

---

## How this looks on the UI

Once this PR is merged, the Sugar desktop environment will render natively in a Wayland session. Here is a preview of the main UI elements that are now fully operational:

*   **The Home Screen (Desktop View):** The classic XO avatar is centered, surrounded by the ring of favorite activities with responsive search filtering.
*   **The Activities List:** Pressing the list view button displays a clean, scrollable list of all installed activity modules with correct versions.
*   **The Sugar Frame (F6 View):** Pushing your mouse to the corners or pressing F6 slides in the top panel and status bars smoothly.

Here are the screenshots showing the live GTK4 Wayland session in action:

### Home Screen Rendering
![GTK4 Home Screen Rendering](/assets/Developers/Dev/week03-home.png)

### Activities List View
![GTK4 Activities List View](/assets/Developers/Dev/week03-list.png)

### The Sugar Frame (F6)
![GTK4 Sugar Frame Border Rendering](/assets/Developers/Dev/week03-frame.png)

---

## Challenges & How I Overcame Them

*   **Porting the Legacy Styling (Sugar Artwork)**
    One of the toughest challenges I faced was migrating the styling. Sugar previously loaded all theme properties, borders, and rounded shapes from the external [sugar-artwork](https://github.com/sugarlabs/sugar-artwork) repository. In GTK4, the style engine changed completely, throwing away element tags. I had to manually write the GTK4 \`sugar.css\` stylesheet from scratch. Getting the borders of the Frame and CSS variables to behave correctly was a huge pain, and it took me hours of tweaking classes to ensure everything rendered cleanly without breaking how icons look.
    
*   **Wrestling with Home Screen Functions and Layout**
    Porting the Home Screen logic was another major headache. The spatial calculations that arrange the activity icons in a circular ring around the central XO character kept failing. GTK4 removes legacy container layouts, and replacing them with modern boxes caused the icons to overlap. I had to rewrite the layout calculations in the code to get the circular favorite activities rendering properly.
    
*   **Search Bar and Event Handling Regressions**
    I ran into issues with the Home search bar. Keystrokes weren't propagating, and the search entry wasn't capturing typing input. This was because GTK4 replaces older event handlers with event controllers. I had to replace the legacy key press handlers with \`Gtk.EventControllerKey\` so the search bar could filter my installed activities list in real-time.
    
*   **Icon Popups (Palettes) Rendering Off-Screen**
    The hover menus and popups on the icons (the Sugar Palettes) were completely broken at first. In GTK3, they were drawn as separate window surfaces that could float anywhere. In GTK4, because of Wayland's strict security, these menus must be built using \`Gtk.PopoverMenu\`. I had to port the old popup logic to the new Popover architecture to ensure they anchor correctly on the icons rather than flying off-screen or crashing the compositor.
    
*   **Container Packing Restructuring**
    GTK4 completely removes old containers like \`Gtk.VBox\`, \`Gtk.HBox\`, and \`Gtk.Alignment\`. I had to go through the codebase and systematically replace them with standard \`Gtk.Box\` and adjust alignment properties like \`halign\` and \`valign\` using code parameters instead of XML layout markup.

---

## Key Learnings

- GTK4 CSS is very strict. We can no longer style elements randomly; we have to assign specific CSS classes (like \`.cp-icon\`) to make sure the styling only applies where we want it to.
- Running the UI under the Wayland display server alongside the Casilda compositor means we have to be very careful about how windows are drawn, as Wayland is much more secure and restrictive than X11.

---

## Next Week's Roadmap

- Now that the home screen works, I will move on to the Journal (where all student work is saved).
- I plan to convert the heavy lists in the Journal to modern, fast layouts.
- I will also start porting the Control Panel where users change their settings.

---

## Resources & References

- GTK4 Toolkit Library - [sugar-toolkit-gtk4](https://github.com/sugarlabs/sugar-toolkit-gtk4)
- Documentation - [Read the Docs](https://sugar-toolkit-gtk4.readthedocs.io/en/latest/)
- GTK4 Migration Guide - [GNOME Docs](https://docs.gtk.org/gtk4/migrating-3to4.html)
- PyPI Package - [sugar-toolkit-gtk4](https://pypi.org/project/sugar-toolkit-gtk4/)
- Sugar Ext Repository - [sugar-ext](https://github.com/sugarlabs/sugar-ext)
- Casilda Compositor - [Casilda](https://gitlab.gnome.org/jpu/casilda/-/tree/main?ref_type=heads)
- Sugar Artwork Repository - [sugar-artwork](https://github.com/sugarlabs/sugar-artwork)

---

## Acknowledgments

A massive thanks to the Sugar Labs community and my mentors for guiding me through the Wayland architecture constraints. Tearing down the core UI is intimidating, but their continuous feedback makes it possible!
`;export{e as default};