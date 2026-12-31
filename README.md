# Friday for Herdr

A pixel-art coordinator for the Herdr sidebar. Friday reacts to agent activity across terminals, from the first planning step to the final report.

![Friday](preview.png)

The live Board uses your terminal metadata.

## Three-column Board

Friday and Monitor sit above the sidebar lists. The focused terminal occupies the center. The Board opens on the right. Use Board to toggle it or Summary to restore the five cards. Files and Changes retain their built-in tab controls. Kanban groups workers by status. PR and Issue list entries supplied for the focused terminal.

The roster treats a pane named Friday or Coordinator as coordinator, falling back to the focused root agent or the first root in the space. It shows up to 20 other agents. Monitor filters running workers. The timer measures the current working state.

Optional metadata comes from terminal labels. Supply current, project-specific values through Herdr Core. Example for a test terminal named demo:

~~~sh
hc label demo 'friday.prs=#12 Review UI|#17 Fix startup' 'friday.issues=#42 Missing icons' 'friday.cost=USD 1.20 today (UTC, project)' 'friday.quota=30/100 account, resets 00:00 UTC'
~~~

Use one open item per pipe-separated entry. Update cost and quota strings at the source. Refresh redraws the latest local metadata. Missing values show Unavailable. GitHub and billing APIs require external data providers. DESIGN.md describes the longer-term layout target. Each of the 20 worker slots has a distinct cat. Active addresses retain their slot while the list is filtered. Assignments reset when the view reloads.

Released under the MIT License.

## Install

Tested on Herdr App 0.1.21 under Ubuntu on WSL. Open Herdr once to initialize its built-in mods. From the extracted repository folder in Bash, run the installer, then select the layout in the running app.

~~~sh
bash tools/install.sh
herdr-app do layout.switch --name quiet-friday
herdr-app status
~~~

The installer uses HERDR_APP_HOME or ~/.config/herdr-app. It stops if either destination already exists. Existing layouts and keyboard shortcuts stay in place.

### Manual installation

1. Copy the entire mods/quiet-friday directory into the Herdr home's mods directory.
2. Copy layouts/quiet-friday.json into its layouts directory.
3. Run the checks below. Leave keys.json in the repository. It is an empty optional keymap.

~~~sh
herdr-app check "${HERDR_APP_HOME:-$HOME/.config/herdr-app}/mods/quiet-friday"
herdr-app do layout.switch --name quiet-friday
~~~

## Activity

| Agent signal | Friday |
| --- | --- |
| No agent or idle | Idle |
| Working | Running |
| Working with planning, delegation, verification or summary cues | Planning, Delegating, Reviewing or Reporting |
| Blocked for a decision | Waiting for input |
| Other block or error | Blocked |
| Completed | Done |
| Unrecognized report | Unknown |

The mod reads Herdr agent and terminal metadata locally. Activity cues depend on what the program reports. The mod uses no subprocesses, external services or credentials.

![Friday v2 animation gallery](art/poses.gif)

## Maintenance

Switch back with **Ctrl+Shift+L** or run the command below. To uninstall, switch away first and remove only the two quiet-friday paths listed under manual installation.

~~~sh
herdr-app do layout.switch --name main
~~~

Run **node tools/check.mjs** with Node 22+ for the optional asset and state checks. Herdr loads the mod directly. The animation gallery is a documentation asset.

## Publishing

Upload the contents of this directory at the repository root, including RECIPE.md and preview.png. For Herdr layout discovery, use the GitHub topic **herdr-layout**. A public repository can be shared with this prompt after replacing OWNER and REPOSITORY.

~~~text
Read ~/.config/herdr-app/AGENTS.md, then add this layout:
https://github.com/OWNER/REPOSITORY
~~~

See [RECIPE.md](RECIPE.md) for the layout specification and [LICENSE](LICENSE) for rights information.


## Worker cats

![Twenty Quiet Morning worker cats](art/workers.png)

The roster uses one transparent atlas. Idle cats blink, working cats bob, blocked cats show an alert, completed cats sparkle and unknown states show a question mark. Names accompany the real agent address and status. The art/workers directory contains individual PNGs and editable SVGs.
