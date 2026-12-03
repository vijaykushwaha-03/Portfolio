# Aura Clash UI in the portfolio

The portfolio uses the MIT-licensed Canvas2D effects and five original samples from [Aura Clash UI, revision 5097316](https://github.com/finktheartist/aura-clash-ui/tree/5097316240b75a64fe9958ef4700c2f141d59bc3). The gallery demonstrates each control separately. The following decisions map them to the existing portfolio.

| Gallery control | Portfolio decision |
| --- | --- |
| Button | Native download links keep browser PDF download behavior. The primary actions use an angular surface and a short crescent slash. The trace action shares the activation cue. |
| Tabs | The architecture workbench uses a labeled tab list with arrow keys, Home, End, and a single tab stop. Changing systems triggers a glint and the flash-step cue. |
| Copy | Contact controls use parry-clang after a confirmed clipboard write. The existing toast displays the value. |
| Toggle | The header speaker exposes its pressed state and saves the preference locally. Enabling sound previews a cue. Theme changes also give audible feedback. |
| Toast | The existing status message handles copy feedback. A second notification would announce the same event twice. |
| Input | Chat and command search already handle typing, submission and focus. They remain quiet while visitors type. |
| Checkbox | The inquiry form uses ordinary form semantics. Selection requires no effects. |
| Radio | Audience and project filters already expose their choices. Capability filter buttons receive the short selection cue. |
| Slider | The portfolio has no continuous setting to adjust. |
| Hold | Downloads and navigation are immediate actions that visitors can activate once. |
| Dropzone | The public portfolio has no file-upload workflow. |
| Meter | The existing trace progress indicator is driven by the workbench simulation. |

## Runtime

The adapted engine in vfx.js draws only the upstream slash, ring, sparks, and glint effects. One shared canvas is created on the first visible interaction. Its logical surface is at most 208 by 64 pixels and its pixel ratio is capped at two. The animation loop stops after the last clearing frame. Reduced-motion mode skips effects.

The five samples are encoded as mono MP3 files. One audio player loads the selected cue upon interaction. Sound defaults to enabled, and muting stops active playback. All asset paths are relative to the page so they work below the GitHub Pages project path. See the accompanying LICENSE for attribution.
