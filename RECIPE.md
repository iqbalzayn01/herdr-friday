# Friday for Herdr

Friday watches the agent list from the bottom of the sidebar. Her pose and a short label show the most urgent activity while the terminal stays available for input.

![Friday for Herdr](preview.png)

## What you see

Place Monitor and a scrollable worker roster under Friday. Add a toolbar under the tabs and a resizable 420 px Board beside the terminal. Arrange Workers and Token cost today above Pull requests and Issues. Put ChatGPT token quota across the bottom.

The expanded sidebar starts at 268 px. Search, spaces and agents sit above a 106 px Friday block. The machine footer sits below it. Friday occupies 90 × 100 px beside her name, Coordinator role and current activity. The three text sizes are 15, 11 and 12 px. Inherit the app font and theme. Use the theme's blocked color for obstacles, oat #E5CFB9 for input and sage #A6B89C for other markers. Keep the right side available for tabs, terminal panes, Files and Changes.

## How it behaves

- Prefer blocked or error, then working, done, unknown and idle. Focus, pinning and recent sequence resolve ties.
- Working defaults to typing. Planning lights a bulb, delegation points at workers, reviewing marks a clipboard and reporting shows a chart. An active child signals delegation.
- A decision request shows a speech bubble. Other blocks raise a warning. Done raises both arms, idle breathes and unknown shrugs.
- Below 160 px show a 36 × 40 px character with the activity in a hover tooltip. Friday is informational. Retain the host's clicks and shortcuts.
- Loop each pose over four seconds. Reset on a pose change, skip duplicate frames, and suspend scheduling while the host reports a hidden window.

## Built from

Use board.js for monitor, roster, toolbar and board blocks. Use terminal labels for optional metrics as described in README.md. Use shared view state for the monitor filter and selected Board view.

Start from the main layout in Herdr App 0.1.21. The root row contains sidebar and work. In the sidebar use sheet-side for top, spaces, agents and foot. Insert quiet-friday immediately below sidebar-top. In work, use sheet-tabs above work-body. Keep the active tab with sheet-pane headers and the Files and Changes panel with bare set to true.

The quiet-friday mod uses GPUI elements and Herdr agents(), terminals(), theme(), layout() and window(). state.js chooses the pose from status, active children, report text, activity labels and title. main.js schedules the next distinct frame using the host clock and a single pending callback. atlas.js indexes 50 steps per pose into friday.png, a 19 × 18 sheet of 108 × 120 transparent cells. Crop to one cell. The mod runs entirely inside Herdr.

## Watch out

The full sheet contains 342 unique frames. Keep the image path synchronized with the folder name. Keep built-in mods from the host version. The coordinator summarizes activity across agents. Detailed poses depend on reported cues. Retain the current keymap. The cover features Friday in her idle pose.

## Done when

- The mod passes herdr-app check and the quiet-friday layout loads with an empty errors list.
- The full sidebar displays one coordinator and the rail exposes its status on hover.
- Working, blocked, done and idle switch poses. The ten test cases pass in tools/check.mjs.
- Terminal input, Files, Changes and layout switching still work.

The worker list uses cats.js and cats.png. Keep a unique slot per worker before filtering. The eight columns represent resting, blink, working, sparkle, blocked, done, unknown and alternating work frames. The 20 rows use the eight Quiet Morning master colors.
