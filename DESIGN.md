# Herdr Quiet Morning — Cozy Pixel Terminal Design System

**Version:** 1.1\
**Product:** Herdr — AI Agent Harness\
**Theme:** Quiet Morning / Dark\
**Design direction:** Cozy · Modern · Minimalist · Nature · Pixel Art\
**Status:** Target layout for Herdr. Friday v2 animation assets are available. Board integrations require data sources.

## 1. Purpose and scope

Quiet Morning is a calm, organic visual identity for a professional, terminal-first engineering workspace. It combines an understated dark terminal with restrained pixel-art accents, clear agent state indicators, and warm natural colors.

The terminal is the primary interface. The theme must improve readability and orientation without changing the harness's orchestration behavior, command handling, shortcuts, terminal output, session management, or existing workflow.

This document supersedes the general Quiet Morning pixel-art design document for Herdr. Its original eight master colors remain unchanged.

### Design references

The supplied Herdr Terminal sketch defines the two header areas, three workspace columns and Board card order. Sections 6 and 8 specify their behavior. The original Quiet Morning palette governs color. The [Friday v2 manifest](art/poses.json) defines the animation files and timing. Dimensions, responsive thresholds and interaction details below are proposed defaults.

## 2. Design principles

- **Cozy:** warm ivory and oat accents, soft organic colors, generous breathing room, no visual aggression.
- **Modern:** precise alignment, clear hierarchy, disciplined typography, predictable interactions.
- **Minimalist:** show meaningful data; remove decorative panels, redundant labels, gradients, and permanent ornamental graphics.
- **Nature:** evoke morning sky, sage foliage, natural wood, and diffused light through color rather than elaborate scenery.
- **Pixel art:** use deliberate cell-aligned clusters, simple silhouettes, and crisp edges for optional branding and agent identity.
- **Terminal-first:** preserve usable space for commands, logs, diffs, code, and agent output.
- **Operational clarity:** errors, permissions, running tasks, and capacity limits take priority over aesthetics.

Keep the terminal surface visually dominant; approximately 90% functional UI and at most 10% decorative branding is a design heuristic, not a fixed layout ratio.

## 3. Canonical master palette

These eight HEX values are immutable master tokens. Use the original names from the earlier design document.

| Primitive token | Name | HEX | Primary role |
| --- | --- | --- | --- |
| `palette.deep_slate` | Deep Slate | `#38464B` | Dark terminal background, ink on light fills |
| `palette.muted_slate` | Muted Slate | `#657C83` | Subtle dividers, decorative/inactive accents |
| `palette.morning_blue` | Morning Blue | `#A1B7BB` | Information, commands, focus, thinking |
| `palette.soft_mist` | Soft Mist | `#D3E0DE` | Secondary text, selected fill |
| `palette.warm_ivory` | Warm Ivory | `#F6F3EA` | Primary foreground, readable labels |
| `palette.oat_beige` | Oat Beige | `#E5CFB9` | Friday identity, waiting, warm emphasis |
| `palette.dusty_clay` | Dusty Clay | `#C5A498` | Warning/error accent, warm pixel detail |
| `palette.soft_sage` | Soft Sage | `#8D9F83` | Worker identity, success, natural detail |

### Composition

Use deep slate as the dominant surface. Let ivory and mist carry most readable content, with blue, sage and beige used selectively for context and hierarchy. Reserve clay for attention and failures. Apply the earlier 60–30–10 concept loosely: dominant dark canvas, supporting neutrals, and sparse accents. Never enforce percentages at the expense of legibility.

### Derived utility colors (not new master colors)

| Token | HEX | Rationale |
| --- | --- | --- |
| `utility.surface_subtle` | `#303D42` | Optional darker sidebar or shell chrome |
| `utility.green_text` | `#A6B89C` | Lightened sage for readable success/working text |
| `utility.red_text` | `#DAB6AB` | Lightened clay for readable errors/warnings |
| `utility.ansi_magenta` | `#CBBAC6` | Muted rose-gray companion for ANSI magenta distinction |

Use utility colors only where contrast or terminal interoperability requires them. They must not replace the master palette or become additional decorative colors. If a strict eight-color mode is needed, use Warm Ivory for status text and retain the master Sage/Clay as non-text markers.

### Color ramps for optional pixel art

- Cool: Deep Slate → Muted Slate → Morning Blue → Soft Mist.
- Warm: Dusty Clay → Oat Beige → Warm Ivory.
- Organic: Deep Slate → Soft Sage → Soft Mist.
- Use 2–4 tones per cluster, sparse dithering, and subtle hue shifts. Do not use pure black, pure white, neon, gradients, or blur for theme-owned assets.

## 4. Semantic color tokens

UI components reference semantic roles, not direct HEX values. The following is a **design-level token manifest in YAML-like notation**, not an official Herdr configuration file. Resolve references in the actual implementation only after discovering supported theme interfaces.

```yaml
theme:
  name: Quiet Morning
  variant: dark
  background:
    canvas: "#38464B"
    sidebar: "#303D42"          # optional derived surface
    terminal: "#38464B"
    input: "#38464B"
  foreground:
    primary: "#F6F3EA"
    secondary: "#D3E0DE"
    muted: "#A1B7BB"            # readable subdued text
    decorative: "#657C83"       # non-essential ornament only
    inverse: "#38464B"
  border:
    subtle: "#657C83"          # decorative separation
    interactive: "#A1B7BB"
    focus: "#A1B7BB"
  selection:
    background: "#D3E0DE"
    foreground: "#38464B"
  cursor:
    color: "#F6F3EA"
    text: "#38464B"
  agent:
    coordinator: "#E5CFB9"
    worker_marker: "#8D9F83"
    worker_label: "#F6F3EA"
  status:
    info: "#A1B7BB"
    thinking: "#A1B7BB"
    working_marker: "#8D9F83"
    success_marker: "#8D9F83"
    success_text: "#A6B89C"
    waiting: "#E5CFB9"
    warning: "#E5CFB9"
    error_marker: "#C5A498"
    error_text: "#DAB6AB"
    idle: "#D3E0DE"
    offline: "#A1B7BB"
```

### Usage rules

- Selected rows use Soft Mist fill and Deep Slate text; recolor every visible child glyph if necessary.
- Focus and selection are different: focus adds a visible marker/border; selection also identifies the current session. Never rely on fill alone.
- Friday has a stable beige identity accent. Worker markers use sage, while worker names remain legible ivory. Role colors do not indicate runtime state.
- Essential borders and active controls use Morning Blue. Low-contrast Muted Slate is appropriate only for optional separators and inactive ornament.
- Do not globally recolor terminal output as though it were shell chrome. The embedded terminal or child process may own its colors.

## 5. Agent architecture and identity

```text
Friday [Coordinator]
  |-- Worker 01 [discipline / role]
  |-- Worker 02 [discipline / role]
  |-- Worker 03 [discipline / role]
  |-- ...
  `-- Worker 20 [maximum capacity]
```

There is one coordinator, Friday, and at most 20 worker agents in the proposed architecture (21 agent identities including Friday). The worker limit is global to the depicted coordinator–worker model, not 20 per discipline. Do not infer fixed allocations, a scheduling policy, or sub-agent nesting from the sketch.

| Discipline | Compact label | Example responsibilities (illustrative) |
| --- | --- | --- |
| Software Engineering | Software | Frontend, backend, full-stack development |
| Quality Engineering | Quality | Testing, QA, verification |
| Platform & Infrastructure | Platform | DevOps, reliability, infrastructure, deployment |
| Cybersecurity | Security | Security review, vulnerability assessment |
| Technology Architecture | Architecture | System design, architectural review |

Discipline labels describe worker specialization, not a mandatory set of five runtime agents. Group or filter by discipline only if the runtime exposes reliable metadata. Never invent workers, statuses, or progress.

Friday should be distinguishable by its name, explicit Coordinator label, a dedicated icon/initial, and beige accent. Worker identity uses a stable worker ID or existing session name; duplicate names must remain distinguishable using IDs. If runtime metadata is missing, show an honest neutral label.

Capacity display, where supported: `Workers 07/20`. Count allocated workers according to the verified runtime definition, not merely those in Working state. Use a separate working count if needed. If the limit is reached, reflect the runtime's actual behavior and show a clear message; never silently create an additional worker or implement orchestration logic in a visual component.

## 6. Terminal layout

### Wide workspace

The left header aligns with the agent roster. A single session bar spans the terminal and Board. Align the tops and bottoms of all three work areas. The sketch gives roughly 20% of the usable width to agents, 37% to the terminal and 43% to Board.

~~~text
┌──────────────────────────┐ ┌─────────────────────────────────────────────────────────────────────────────────────────┐
│ Search or run    Monitor │ │ Tab 1  +   Codex ~/… Running 02:14   Kanban  PR  Issue  Summary  Files  Changes │
└──────────────────────────┘ └─────────────────────────────────────────────────────────────────────────────────────────┘
┌──────────────────────────┐ ┌───────────────────────────────────────┐ ┌───────────────────────────────────────────────┐
│ [sprite] Friday          │ │                                       │ │ Board                               Refresh   │
│          Coordinator     │ │ Active ChatGPT / Codex session         │ │ Project title                                 │
│          Planning        │ │                                       │ │ Subtitle and current statement                │
│                          │ │                                       │ │                                               │
│ [sprite] Worker 01       │ │                                       │ │ ┌────────────────────┐ ┌────────────────────┐ │
│          Reviewing       │ │                                       │ │ │ Workers            │ │ Token cost today   │ │
│                          │ │                                       │ │ └────────────────────┘ └────────────────────┘ │
│ [sprite] Worker 02       │ │                                       │ │ ┌────────────────────┐ ┌────────────────────┐ │
│          Running         │ │                                       │ │ │ Pull requests      │ │ Issues             │ │
│          …               │ │                                       │ │ └────────────────────┘ └────────────────────┘ │
│ [sprite] Worker 20       │ │ ┌───────────────────────────────────┐ │ │ ┌───────────────────────────────────────────┐ │
│          Idle            │ │ │ Command input                     │ │ │ │ ChatGPT token quota                       │ │
│                          │ │ └───────────────────────────────────┘ │ │ └───────────────────────────────────────────┘ │
└──────────────────────────┘ └───────────────────────────────────────┘ └───────────────────────────────────────────────┘
~~~

All values in the wireframe are illustrative. Use a 46 px header, 8–12 px gutters, 12 px interior padding and subtle 1 px borders with 8–12 px corners. Use the sidebar surface for navigation and the canvas surface for terminal content. Keep the terminal grid square and free of ornamental overlays.

### Agent roster

- Place **Search or run** at the upper left and **Monitor** at the upper right. Search opens the existing command palette. Monitor shows the running count and toggles a running-worker filter. Keep Friday pinned and retain a way to clear the filter when the count reaches zero.
- Put the coordinator first, then up to 20 workers in stable identity order. Scroll the worker list independently. Keep the selected worker visible when possible. Show a quiet empty state when Friday has no workers.
- Each rounded row has a transparent animated character on the left and the agent name, role and text status on the right. Distinguish selection from keyboard focus. Selecting a row focuses its linked session and updates the header and Board context. Status updates alone never steal focus.

### Session bar and terminal

1. Place session tabs and the add-tab control first. Show the active program and working directory next, with middle truncation and the full path accessible on focus.
2. Follow the path with the selected session's textual status and elapsed time. Measure the current run from its reported start, update once per second and stop at completion. Show an em dash when timing is unavailable.
3. Align **Kanban · PR · Issue · Summary · Files · Changes** at the right edge in that order. Give each icon an accessible name, tooltip and selected state. Summary opens Board. Kanban opens task lanes. PR and Issue open the corresponding repository lists. Retain Herdr's default Files and Changes controls, commands and panel behavior.
4. Keep conversation history, output and the native prompt in the center column. The prompt sits at the bottom of the active session. Preserve multiline input, contextual hints, scrolling, selection, paste and key routing. Use the prompt owned by the active CLI.

### Board and data scope

Show **Board** at the top left and the refresh icon at the top right. Follow with the project title, a subtitle identifying the workspace or branch, and a short statement of current progress or the next decision. Opening another right-hand view preserves terminal context. Return through Summary.

| Position | Card | Content |
| --- | --- | --- |
| Row 1, left | Workers | Allocated workers out of 20, running count and number needing attention. Exclude Friday. |
| Row 1, right | Token cost today | Today's recorded cost, currency, billing scope and day boundary. Label estimates and show the pricing basis. |
| Row 2, left | Pull requests | Open PR count and review requests for the selected repository. Open the PR view on activation. |
| Row 2, right | Issues | Open issue count and blockers for the same repository. Open the Issue view on activation. |
| Row 3, full width | ChatGPT token quota | Reported usage, limit, unit, account scope and reset time. Draw a usage bar only when the numerator and denominator share a unit and window. |

Give each card a heading and an inset value area. Keep billing cost and ChatGPT quota independent. Never infer quota from spending. Label any account-wide figure explicitly. Use zero only for a confirmed empty result. Show **Unavailable** for missing access or unsupported metrics.

Refresh updates Board data for the current context, keeps the last good values visible with their timestamp and coalesces duplicate requests. Discard late responses from another project. Give failed cards an inline retry. Preserve terminal focus, scrollback, session duration and agent activity throughout.

### Responsive behavior

- **Wide** — Show all three columns when the roster fits at 240 px, Board fits at 420 px and the terminal retains at least 80 measured character cells plus padding. Allow resizing.
- **Medium** — Collapse Board into a toggleable side panel first. Collapse the roster to a character rail next. Keep names and statuses available via keyboard focus. Move secondary toolbar commands into an overflow menu in the same order.
- **Narrow or short** — Use one workspace view at a time, with a return action to the terminal. Stack Board cards in reading order. Keep the prompt reachable and let each list scroll independently. Restore the previous split and selection when space returns.

## 7. Typography and iconography

- Recommended monospace font: **JetBrains Mono**. Alternative: **IBM Plex Mono** or the user's installed terminal monospace.
- Suggested host setting: 12–14 pt starting size; retain user zoom, OS scaling, terminal font configuration and font preferences.
- Use normal weight for output, medium/bold for active titles, Friday and essential emphasis. Avoid all-caps labels except compact severity tags when useful.
- Use one real monospace font for terminal content. Pixel fonts are optional branding only; do not apply them to code, logs, commands, or status text.
- Prefer simple single-cell Unicode markers if supported; offer ASCII equivalents automatically or by preference.
- Nerd Fonts are optional, never required. Avoid emoji and ambiguous-width glyphs in alignment-sensitive tables.
- Preserve the distinction between code ligatures and literal characters; prefer disabling ligatures in grid-sensitive views if necessary to prevent misleading rendering.

## 8. Friday v2 and worker characters

Use Friday's dark wavy hair, ivory shirt, sage trousers and slate shoes consistently across all coordinator poses. Anchor the feet and reserve the full transparent frame, including room for the laptop, gestures and indicators. Use nearest-neighbor sampling and preserve aspect ratio. The roster contains one Friday card.

Use the [terminal sprites](art/terminal/) at 64 × 72 px for compact rows and the [full sprites](art/full/) at 108 × 120 px where space permits. Each folder supplies APNG and GIF. Load one format per character. Use a worker's own sprite when available. Assign the 20 [worker cats](art/workers.png) by stable terminal address during the session. Retain a numbered tile as fallback. Keep the role and ID visible in text.

| Friday pose | Activity cue |
| --- | --- |
| Idle | Confirmed standby or no active tasks |
| Running | Working with no more specific activity |
| Planning | Planning or analysis |
| Delegating | Assigning work or coordinating active child agents |
| Reviewing | Reviewing, testing or verifying |
| Waiting for input | Awaiting an answer, permission or approval |
| Blocked | Obstacle or reported failure requiring attention |
| Done | Reported completion |
| Reporting | Preparing a summary or results |
| Unknown | Unrecognized or unavailable state |

Bind each card to its own agent. Friday may summarize the team when the coordinator provides an aggregate status. Preserve the selected session's status in the header. A pose conveys activity while the text retains the precise state and any required action.

## 9. Agent states and feedback

These are proposed UI presentation states. Map to verified events and identifiers; do not introduce fabricated runtime states or infer that an agent is thinking solely because it has not produced output.

| State | Unicode / ASCII | Color role | Visible meaning |
| --- | --- | --- | --- |
| Idle | `○` / `[ ]` | Secondary | No active task (if confirmed) |
| Ready | `●` / `[+]` | Info | Available to accept work |
| Thinking | `◇` / `[?]` | Morning Blue | Planning/reasoning status reported by runtime |
| Working | `●` / `[>]` | Sage marker, ivory or green label | Executing assigned work |
| Reviewing | `▣` / `[R]` | Morning Blue | Review/verification underway |
| Waiting | `◷` / `[~]` | Oat Beige | Waiting on a dependency, input or resource |
| Needs approval | `!` / `[!]` | Oat Beige | User decision required |
| Completed | `✓` / `[OK]` | Sage marker, accessible green label | Assigned task completed |
| Error | `×` / `[X]` | Clay marker, accessible red label | Reported failure; details available |
| Paused | `Ⅱ` / `[||]` | Soft Mist | Execution paused |
| Offline | `○` / `[-]` | Morning Blue | Runtime/session reported disconnected |
| Unknown | `?` / `[?]` | Soft Mist | State absent or unsupported |

Use the text state alongside the symbol; the symbol and color are supplementary. Roles and status must be separate logical tokens. For errors and approval requests, always preserve existing severity, scope, affected agent/task and required user action. Do not automatically dismiss approval or error messages. Report completed tasks separately from active agent states if the runtime distinguishes them.

### Motion and rendering

- Friday v2 loops over 50 frames at 80 ms per frame (4 seconds, 12.5 fps). Switch immediately on activity change. Keep the phase stable across unrelated redraws.
- Share decoded sprites and timing across visible cards. Skip duplicate frames and catch up from elapsed time after a delayed draw. Keep visible background windows animated. Suspend offscreen rows and hidden windows, then resume at the current phase.
- For reduced motion, use a still frame. Use [F] and numbered worker labels in text-only views. Keep critical alerts readable independently of motion. Animation must never trigger data refreshes or agent commands.

## 10. ANSI and terminal interoperability

The master palette defines the visual character. ANSI slots serve arbitrary CLI applications and syntax highlighting; their meanings must remain recognizable even when a program has its own color choices.

### Proposed ANSI 16 mapping

This is a portability reference, not a verified Herdr or terminal-emulator configuration schema. The table uses derived accessible colors for red, green and magenta to improve contrast and preserve hue distinctions. Bright variants are restrained; some share values intentionally.

| Index | ANSI slot | HEX |
| ---: | --- | --- |
| 0 | Black | `#38464B` |
| 1 | Red | `#DAB6AB` |
| 2 | Green | `#A6B89C` |
| 3 | Yellow | `#E5CFB9` |
| 4 | Blue | `#A1B7BB` |
| 5 | Magenta | `#CBBAC6` |
| 6 | Cyan | `#D3E0DE` |
| 7 | White | `#F6F3EA` |
| 8 | Bright Black | `#A1B7BB` |
| 9 | Bright Red | `#DAB6AB` |
| 10 | Bright Green | `#A6B89C` |
| 11 | Bright Yellow | `#F6F3EA` |
| 12 | Bright Blue | `#D3E0DE` |
| 13 | Bright Magenta | `#CBBAC6` |
| 14 | Bright Cyan | `#D3E0DE` |
| 15 | Bright White | `#F6F3EA` |

Default terminal background: Deep Slate. Default foreground: Warm Ivory. Cursor: Warm Ivory. Selection: Soft Mist with Deep Slate foreground.

Known trade-offs: ANSI black foreground is indistinguishable from the default background, and some bright slots share values with other colors. ANSI black is intended primarily as a dark background slot; applications explicitly using it for text may become unreadable. Do not force this palette application-wide until actual CLI samples are tested. If a host cannot address black-text visibility without breaking background semantics, retain that host's existing ANSI palette and apply Quiet Morning to shell-owned elements only. Test reverse video and colored backgrounds; the default-background contrast checks do not guarantee all ANSI pairs.

### Color capability and fallbacks

- Prefer 24-bit truecolor for theme-owned output only when capability is confirmed by the renderer/environment.
- For 256-color terminals, choose the nearest supported colors and re-check contrast; do not assume exact HEX rendering.
- For 16-color terminals, use existing ANSI roles, semantic labels, and explicit focus cues.
- For monochrome/no-color mode, rely on text, ASCII glyphs, underline/reverse video or other supported focus indicators. Keep all states distinguishable without color.
- Respect existing color preferences such as NO_COLOR where supported; explicit user options take precedence according to the application's verified behavior.
- Preserve child-process ANSI, cursor movement, alternate screen, scrollback, escape sequences, and keyboard input. Do not inject per-cell mascot graphics into a PTY stream or globally strip ANSI.
- Prefer the terminal's native palette/configuration API over manually emitting escape sequences, and never send theme changes to a user's shell without explicit support.

## 11. Accessibility

Use WCAG-style contrast targets as practical design criteria for terminal readability: at least **4.5:1 for normal text**, and **3:1 for essential non-text indicators/borders**. These are design targets, not a claim of product-wide compliance.

### Calculated contrast on the canonical Deep Slate background

| Foreground | Contrast | Guidance |
| --- | ---: | --- |
| Warm Ivory | 8.82:1 | Primary text |
| Soft Mist | 7.22:1 | Secondary text |
| Oat Beige | 6.50:1 | Friday and attention labels |
| Morning Blue | 4.66:1 | Informational text and focus |
| Dusty Clay | 4.26:1 | Non-text accent; use ivory or derived red for small labels |
| Soft Sage | 3.46:1 | Non-text marker; use ivory or derived green for labels |
| Muted Slate | 2.22:1 | Non-essential decorative separation only |
| Derived green text | 4.64:1 | Success/working text |
| Derived red text | 5.25:1 | Error text |

Ratios are rounded and calculated using sRGB relative luminance. On selected Soft Mist fill, Deep Slate has 7.22:1 contrast. Recalculate foreground/background pairs if the actual renderer uses opacity, different surfaces, color quantization, selection overrides, or a user's custom palette.

### Interaction and inclusion

- All existing navigation and controls must remain keyboard-operable. Preserve verified shortcuts, terminal keybindings, copy/paste, and focus order.
- Focus must be visually identifiable without color; do not remove the cursor or rely on a subtle background change.
- Keep text status labels, a monochrome mode, ASCII fallback, and readable typography.
- Honor zoom, dynamic window size and user-configured fonts; measure cell widths for wide graphemes.
- Ensure assistive technologies can read critical role/state information where the host supports accessible text or semantic UI. A mascot or colored marker never replaces a text label.
- Minimize live-region-like announcements/redraw noise and preserve critical approval/error messages.
- Test standard and high-contrast settings, color-vision limitations, narrow windows, static/no-color modes and clipboard behavior.

## 12. Implementation guidelines

### Phase 0 — Verify the real Herdr integration

Before changing code, inspect the actual repository and installed/runtime version. Identify:

1. Ownership of shell chrome, workspace/agent navigation, terminal emulator or PTY, and the embedded agent CLI.
2. Existing theme files, settings, configurable palettes, token definitions, rendering components and theme persistence.
3. Runtime coordinator/worker model, capacity rules, available metadata and actual state events.
4. Existing keyboard bindings, pane resizing, scrollback, cursor, selection and accessibility support.
5. Terminal color capabilities, fonts, Unicode widths and platform differences.

If Herdr offers a documented theme mechanism, adapt this token design to that mechanism. If it only supports terminal emulator colors or separate shell preferences, apply changes at those layers and record what cannot be customized. If source-level theming is required, make a minimal presentation-layer change only after inspection. Do not assume a config path, language, framework, CLI flag, event name, or official token key from this document.

### Phase 1 — Core theme

- Centralize primitive values and semantic aliases; validate immutable master HEX values.
- Apply palette to supported shell chrome, terminal defaults and selection/focus.
- Preserve current navigation, session layout, and command routing.
- Keep existing theme as a fallback; make Quiet Morning reversible.

### Phase 2 — Agent-aware presentation

- Bind Friday and worker labels to trusted existing agent/session metadata.
- Show state and counts based on authoritative runtime data; validate the depicted 20-worker capacity against actual behavior.
- Implement compact/expanded layouts only through supported navigation mechanisms.
- Keep permission/error prompts and critical terminal output visible.

### Phase 3 — Roster and Board

Bind the roster to the Friday v2 manifest and available worker art. Connect the six header actions to their views. Verify the project, repository and billing scopes for each card. Implement the missing-data and retry behavior from section 6.

### Phase 4 — Validate integration

Check platform-specific rendering, terminal color capability, embedded CLI appearance, keyboard navigation and runtime correctness. Document any unsupported customization, preserve a rollback path, and avoid changing business logic just to match visuals.

## 13. Acceptance checklist

- [ ] All eight original Quiet Morning master colors are present and unchanged.
- [ ] Terminal-first layout retains existing workspace navigation, session tabs, terminal output, command input and status/shortcut hints.
- [ ] Friday is visually recognizable as the single coordinator.
- [ ] Worker display supports up to 20 workers across the five disciplines without clipping or implying fixed allocations.
- [ ] Counts, state and capacity feedback use actual runtime data; unknown data is honestly labeled.
- [ ] Semantic tokens drive UI colors; necessary utility shades remain separately documented.
- [ ] Essential text meets the 4.5:1 target and non-text focus/status meets the 3:1 target on actual rendered surfaces.
- [ ] Focus remains visible; selected rows use legible foreground/background pairs.
- [ ] ANSI truecolor/256/16-color and monochrome paths are evaluated where supported; black-text and reverse-video cases are explicitly tested.
- [ ] Existing child CLI output, PTY behavior, keyboard shortcuts, input, copy/paste and scrollback remain intact.
- [ ] Agent roster and terminal area are usable at 120+, 80–119 and sub-80 column widths; long names and short viewports are exercised.
- [ ] Search or run and Monitor share the roster header. The selected agent, path, status and timer agree.
- [ ] The six toolbar actions follow the sketch. Files and Changes retain default behavior.
- [ ] Board shows two pairs of cards and the full-width quota card. Test missing data, stale results and project changes during refresh.
- [ ] Check all ten poses, reduced motion, foreground and visible background playback, and scrolling with 20 workers.
- [ ] Verify the center prompt stays accessible when the side panels collapse.
- [ ] No distracting animation, visual clutter, or extra web/game interface is introduced.
- [ ] Theme can be disabled or reverted; any unsupported feature is documented.
- [ ] Actual Herdr configuration/schema and source integration have been verified before implementation.

## 14. Design governance

Treat this file as the single source of truth for Herdr's Quiet Morning theme. Keep changes to canonical colors explicit and user-approved. Record future changes to semantic tokens, derived colors, component guidance, and runtime assumptions in version history. Implementation must be reviewed against the actual source and observed screenshots.

| Version | Change |
| --- | --- |
| 1.1 | Adopted the three-column Herdr sketch, Board data scopes, toolbar order, responsive behavior and Friday v2 animation contract. |
| 1.0 | Adapted the original Quiet Morning pixel-art palette to Herdr's terminal-first workflow, Friday/worker architecture, semantic theme roles, ANSI mapping, accessibility, and implementation plan. |

**Boundary:** This document defines a proposed visual system. It does not install a theme, modify Herdr, verify that Herdr exposes these capabilities, or represent an official configuration specification.
