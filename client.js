window.__ModuleLoader__.load({
  id: 'dsh-lucia-theme',
  factory(require) {
    const React = require('react');
    const h = React.createElement;
    /* LUCIA_SKIN_BEGIN */
    const LUCIA_SKIN = "/* ==========================================================================\n   LUCIA · PYROATH  /  誓焰终端\n   深红黑 + 玫瑰金 —— 以《战双帕弥什》露西亚·誓焰为原型。\n   这些规则在单文件主题的样式表末尾加载，用来收敛 Aemeath 源码里的浅粉青配色。\n   ========================================================================== */\n\nhtml body {\n  --luc-deep: #12070A;\n  --luc-bg: #1A0B10;\n  --luc-surface: #3A1B22;\n  --luc-accent: #C94F5C;\n  --luc-gold: #D8A5A0;\n  --luc-gold-hi: #E8B4B0;\n  --luc-ink: #FFE1E6;\n  --luc-text: #F5E6E8;\n  --luc-muted: #A79599;\n  --luc-border: rgba(216, 165, 160, 0.35);\n  --luc-line: rgba(201, 79, 92, 0.35);\n  --luc-glow: rgba(201, 79, 92, 0.42);\n  color-scheme: dark;\n}\n\nhtml body,\nhtml body[data-ds-dark-theme] {\n  --dsw-alias-bg-base: rgba(18, 7, 10, 0) !important;\n  --dsw-alias-bg-layer-1: #2A1219 !important;\n  --dsw-alias-bg-layer-2: #32161E !important;\n  --dsw-alias-bg-layer-3: #3A1B22 !important;\n  --dsw-alias-bg-layer-4: #1A0B10 !important;\n  --dsw-alias-bg-overlay: #1A0B10 !important;\n  --dsw-alias-label-primary: #F5E6E8 !important;\n  --dsw-alias-label-secondary: #D8A5A0 !important;\n  --dsw-alias-label-tertiary: #A79599 !important;\n  --dsw-alias-label-inverse: #FFE1E6 !important;\n  --dsw-alias-border-l1: rgba(216, 165, 160, 0.20) !important;\n  --dsw-alias-border-l2: rgba(216, 165, 160, 0.38) !important;\n  --dsw-alias-brand-primary: #C94F5C !important;\n  --dsw-alias-interactive-bg-hover: rgba(201, 79, 92, 0.18) !important;\n  --dsw-alias-interactive-bg-active: rgba(201, 79, 92, 0.28) !important;\n  --dsw-alias-state-success-primary: #D8A5A0 !important;\n  --dsw-alias-state-warn-primary: #E8B4B0 !important;\n  --dsw-specific-sidebar-fill: #1A0B10 !important;\n  --dsw-specific-menu: #211017 !important;\n  --dsw-specific-input-major: #1A0B10 !important;\n  --dsw-specific-selector: #3A1B22 !important;\n  --dsw-specific-bubble: rgba(58, 27, 34, 0.9) !important;\n}\n\nhtml body ::selection {\n  background: rgba(201, 79, 92, 0.55) !important;\n  color: #FFE1E6 !important;\n}\n\n/* ---- wallpaper floor ---------------------------------------------------- */\nhtml body #luc-backdrop {\n  background:\n    radial-gradient(100% 85% at 50% 0%, #3A1B22 0%, #1A0B10 48%, #12070A 100%) !important;\n}\nhtml body #luc-backdrop video {\n  filter: brightness(0.9) contrast(1.02) saturate(0.95) !important;\n}\nhtml body #luc-backdrop .luc-veil {\n  background-image:\n    linear-gradient(180deg, rgba(18, 7, 10, 0.02) 0%, rgba(18, 7, 10, 0.14) 46%, rgba(18, 7, 10, 0.72) 100%) !important;\n}\n\n/* ---- custom window frame ------------------------------------------------ */\nhtml body #luc-frame .luc-frame-top {\n  background: transparent !important;\n  border-bottom: 0 !important;\n  box-shadow: none !important;\n  backdrop-filter: none !important;\n  -webkit-backdrop-filter: none !important;\n}\nhtml body #luc-frame .luc-menu-fake b,\nhtml body #luc-frame .luc-dial-key {\n  color: #E8B4B0 !important;\n}\nhtml body #luc-frame .luc-menu-fake b.is-hot {\n  background: rgba(58, 27, 34, 0.92) !important;\n  box-shadow: 0 0 0 1px rgba(216, 165, 160, 0.28) !important;\n}\n\n/* ---- sidebar: deep wine-black and a single rose-gold seam ---------------- */\nhtml body [data-shell-leading],\nhtml body .wtg9ga_root {\n  position: relative;\n  background:\n    radial-gradient(85% 26% at 82% 3%, rgba(201, 79, 92, 0.20), rgba(201, 79, 92, 0) 70%),\n    radial-gradient(90% 38% at 18% 100%, rgba(58, 27, 34, 0.72), rgba(58, 27, 34, 0) 74%),\n    linear-gradient(180deg, #1A0B10 0%, #170A0E 58%, #12070A 100%) !important;\n  color: #F5E6E8 !important;\n  border-radius: 0 !important;\n  box-shadow: inset -1px 0 0 rgba(216, 165, 160, 0.22) !important;\n  --dsw-alias-label-primary: #F5E6E8 !important;\n  --dsw-alias-label-secondary: #D8A5A0 !important;\n  --dsw-alias-label-tertiary: #A79599 !important;\n  --dsw-alias-label-inverse: #FFE1E6 !important;\n  --dsw-alias-bg-layer-1: #241016 !important;\n  --dsw-alias-bg-layer-2: #32161E !important;\n  --dsw-alias-bg-layer-3: #3A1B22 !important;\n  --dsw-alias-border-l1: rgba(216, 165, 160, 0.22) !important;\n  --dsw-alias-border-l2: rgba(216, 165, 160, 0.40) !important;\n  --dsw-alias-interactive-bg-hover: rgba(201, 79, 92, 0.18) !important;\n  --dsw-alias-interactive-bg-active: rgba(201, 79, 92, 0.30) !important;\n  --dsw-specific-sidebar-fill: #1A0B10 !important;\n}\nhtml body [data-shell-leading]::after,\nhtml body .wtg9ga_root::after {\n  box-shadow: inherit !important;\n  border-radius: 0 !important;\n}\nhtml body .wtg9ga_root::before {\n  display: none !important;\n}\n/* Aemeath's dark-mode sidebar block has (0,2,1) specificity; pin our ink with\n   at least the same weight so the host's session rows stay readable. */\nhtml body[data-ds-dark-theme] .wtg9ga_root,\nhtml body[data-ds-dark-theme] [data-shell-leading],\nhtml body:not([data-ds-dark-theme]) .wtg9ga_root,\nhtml body:not([data-ds-dark-theme]) [data-shell-leading] {\n  --dsw-alias-label-primary: #F5E6E8 !important;\n  --dsw-alias-label-secondary: #D8A5A0 !important;\n  --dsw-alias-label-tertiary: #A79599 !important;\n  --dsw-alias-label-caption: #A79599 !important;\n  --dsw-alias-label-inverse: #FFE1E6 !important;\n  --dsw-alias-label-primary-inverted: #1A0B10 !important;\n  --dsw-alias-bg-layer-1: #241016 !important;\n  --dsw-alias-bg-layer-2: #32161E !important;\n  --dsw-alias-bg-layer-3: #3A1B22 !important;\n  --dsw-alias-border-l1: rgba(216, 165, 160, 0.22) !important;\n  --dsw-alias-border-l2: rgba(216, 165, 160, 0.40) !important;\n  --dsw-alias-border-l3: rgba(216, 165, 160, 0.24) !important;\n  --dsw-alias-border-l4: rgba(216, 165, 160, 0.18) !important;\n  --dsw-alias-interactive-bg-hover: rgba(201, 79, 92, 0.18) !important;\n  --dsw-alias-interactive-bg-active: rgba(201, 79, 92, 0.30) !important;\n  --dsw-alias-button-elevated-fill: #32161E !important;\n  --dsw-alias-button-floating-hover: #3A1B22 !important;\n  --dsw-specific-sidebar-fill: #1A0B10 !important;\n  color: #F5E6E8 !important;\n}\nhtml body .wtg9ga_root .wtg9ga_regionArea,\nhtml body .wtg9ga_root .wtg9ga_regionArea * {\n  font-family: \"Microsoft YaHei\", \"MS YaHei\", \"PingFang SC\", Tahoma, sans-serif !important;\n}\nhtml body .wtg9ga_root button,\nhtml body .wtg9ga_root [role=\"button\"] {\n  transition: background-color 140ms ease, border-color 140ms ease, color 140ms ease;\n}\nhtml body .wtg9ga_root .wtg9ga_toggle {\n  color: #D8A5A0 !important;\n}\nhtml body .wtg9ga_root .wtg9ga_toggle:hover {\n  background: rgba(201, 79, 92, 0.18) !important;\n  color: #FFE1E6 !important;\n}\nhtml body .wtg9ga_root .wtg9ga_panelTitle {\n  color: #A79599 !important;\n  opacity: 0.95 !important;\n  letter-spacing: 0.08em !important;\n}\nhtml body .wtg9ga_panelEntry {\n  background: rgba(58, 27, 34, 0.38) !important;\n  border: 1px solid rgba(216, 165, 160, 0.12) !important;\n  color: #F5E6E8 !important;\n  box-shadow: none !important;\n  backdrop-filter: none !important;\n  -webkit-backdrop-filter: none !important;\n}\nhtml body .wtg9ga_panelEntry:hover {\n  background: rgba(58, 27, 34, 0.76) !important;\n  border-color: rgba(216, 165, 160, 0.28) !important;\n}\nhtml body .wtg9ga_panelEntryActive {\n  background: linear-gradient(90deg, rgba(201, 79, 92, 0.32), rgba(58, 27, 34, 0.70)) !important;\n  border-color: rgba(201, 79, 92, 0.48) !important;\n  box-shadow: inset 3px 0 0 #C94F5C, 0 8px 22px -16px rgba(201, 79, 92, 0.65) !important;\n  color: #FFE1E6 !important;\n}\nhtml body .wtg9ga_panelEntryActive * {\n  color: #FFE1E6 !important;\n}\n\n/* ---- new-session button: 绯焰星标 + rose-gold rim ------------------------ */\nhtml body .wtg9ga_newSession {\n  position: relative !important;\n  background:\n    linear-gradient(135deg, rgba(58, 27, 34, 0.98) 0%, rgba(35, 15, 21, 0.98) 58%, rgba(26, 11, 16, 0.98) 100%) padding-box,\n    linear-gradient(135deg, rgba(255, 225, 230, 0.92), rgba(216, 165, 160, 0.82) 46%, rgba(201, 79, 92, 0.95)) border-box !important;\n  color: #FFE1E6 !important;\n  border: 1px solid transparent !important;\n  border-radius: 12px !important;\n  clip-path: none !important;\n  box-shadow: 0 12px 28px -18px rgba(0, 0, 0, 0.9), inset 0 1px 0 rgba(255, 225, 230, 0.08), 0 0 22px -14px rgba(201, 79, 92, 0.65) !important;\n  filter: none !important;\n}\nhtml body .wtg9ga_newSession:hover {\n  background:\n    linear-gradient(135deg, rgba(69, 31, 41, 0.99) 0%, rgba(46, 20, 28, 0.99) 58%, rgba(30, 12, 18, 0.99) 100%) padding-box,\n    linear-gradient(135deg, #FFE1E6, #D8A5A0 46%, #E8B4B0) border-box !important;\n  box-shadow: 0 14px 32px -18px rgba(0, 0, 0, 0.95), inset 0 1px 0 rgba(255, 225, 230, 0.12), 0 0 26px -12px rgba(201, 79, 92, 0.7) !important;\n  filter: none !important;\n}\nhtml body .wtg9ga_newSession * {\n  color: #FFE1E6 !important;\n  text-shadow: none !important;\n}\nhtml body .wtg9ga_newSessionText {\n  font-weight: 700 !important;\n  letter-spacing: 0.04em !important;\n}\nhtml body .wtg9ga_newSessionContent::before {\n  width: 22px !important;\n  height: 22px !important;\n  flex: 0 0 22px !important;\n  background: var(--luc-icon) center / contain no-repeat !important;\n  filter: drop-shadow(0 0 5px rgba(232, 180, 176, 0.35)) !important;\n}\n[data-windows-titlebar] .wtg9ga_root.wtg9ga_collapsed .wtg9ga_newSession {\n  background: transparent !important;\n  border: 0 !important;\n  box-shadow: none !important;\n  clip-path: none !important;\n}\n[data-windows-titlebar] .wtg9ga_root.wtg9ga_collapsed .wtg9ga_newSession:hover {\n  background: rgba(58, 27, 34, 0.75) !important;\n}\nhtml[data-windows-titlebar]:has([data-sidebar-collapsed]) .wtg9ga_collapsed .wtg9ga_toggle {\n  color: #E8B4B0 !important;\n}\n\n/* ---- sidebar wordmark ---------------------------------------------------- */\nhtml body .wtg9ga_brandName {\n  width: 224px !important;\n}\nhtml body .wtg9ga_brandName::after {\n  content: \"Lucia\" !important;\n  height: 30px !important;\n  font: italic 700 27px/1 \"Palatino Linotype\", \"Book Antiqua\", Georgia, \"Times New Roman\", serif !important;\n  letter-spacing: 0.035em !important;\n  background: none !important;\n  -webkit-background-clip: border-box !important;\n  background-clip: border-box !important;\n  color: #F4D0CB !important;\n  -webkit-text-fill-color: #F4D0CB !important;\n  text-shadow: 0 1px 0 rgba(58, 27, 34, 0.85), 0 0 12px rgba(201, 79, 92, 0.38) !important;\n  filter: drop-shadow(0 1px 0 rgba(0, 0, 0, 0.45)) drop-shadow(0 0 10px rgba(201, 79, 92, 0.35)) !important;\n}\nhtml body .wtg9ga_brandName::before {\n  content: \"GRAY RAVEN\" !important;\n  height: 17px !important;\n  padding: 0 7px !important;\n  color: #FFE1E6 !important;\n  background: rgba(58, 27, 34, 0.88) !important;\n  border: 1px solid rgba(216, 165, 160, 0.32) !important;\n  border-radius: 999px !important;\n  font: 10px/1 \"LuciaPixel\", \"SimSun\", monospace !important;\n  letter-spacing: 0.08em !important;\n  box-shadow: 0 4px 14px -8px rgba(0, 0, 0, 0.8), inset 0 1px 0 rgba(255, 225, 230, 0.07) !important;\n}\n/* ---- sidebar portrait: feathered into the column, never a boxed-off page -- */\nhtml body .luc-side-figure {\n  display: block !important;\n  position: absolute !important;\n  left: 0 !important;\n  bottom: 0 !important;\n  width: 100% !important;\n  height: auto !important;\n  max-height: 72vh !important;\n  object-fit: cover !important;\n  object-position: 50% 0% !important;\n  z-index: -2 !important;\n  opacity: 0.60 !important;\n  border: 0 !important;\n  background: none !important;\n  transform: none !important;\n  pointer-events: none !important;\n  filter: brightness(0.92) contrast(1.05) sepia(0.30) hue-rotate(-24deg) saturate(1.85) !important;\n  -webkit-mask-image: linear-gradient(180deg, transparent 0%, rgba(0, 0, 0, 0.16) 10%, rgba(0, 0, 0, 0.86) 26%, #000 42%, #000 77%, rgba(0, 0, 0, 0.66) 92%, transparent 100%) !important;\n  mask-image: linear-gradient(180deg, transparent 0%, rgba(0, 0, 0, 0.16) 10%, rgba(0, 0, 0, 0.86) 26%, #000 42%, #000 77%, rgba(0, 0, 0, 0.66) 92%, transparent 100%) !important;\n}\nhtml body .luc-side-scrim {\n  display: block !important;\n  position: absolute !important;\n  inset: 0 !important;\n  z-index: -1 !important;\n  pointer-events: none !important;\n  background:\n    linear-gradient(180deg, rgba(26, 11, 16, 0.98) 0%, rgba(26, 11, 16, 0.94) 27%, rgba(26, 11, 16, 0.58) 43%, rgba(26, 11, 16, 0.16) 57%, rgba(26, 11, 16, 0.08) 68%, rgba(26, 11, 16, 0.66) 82%, rgba(18, 7, 10, 0.96) 93%, #12070A 100%),\n    linear-gradient(90deg, rgba(26, 11, 16, 0.66) 0%, rgba(26, 11, 16, 0) 22%, rgba(26, 11, 16, 0) 80%, rgba(26, 11, 16, 0.66) 100%) !important;\n}\nhtml body .luc-side-deco {\n  z-index: 0 !important;\n  /* Keep the scrim on the portrait (mask + filter); a full-column scrim here\n     would paint over the brand row and the workspace list. */\n  background: none !important;\n}\nhtml body .luc-side-verse {\n  color: #FFE1E6 !important;\n  background: none !important;\n  -webkit-text-fill-color: #FFE1E6 !important;\n  font: 500 12.5px/1.8 \"STKaiti\", \"KaiTi\", \"Source Han Serif SC\", \"Noto Serif SC\", \"SimSun\", serif !important;\n  letter-spacing: 0.035em !important;\n  text-shadow: 0 1px 10px rgba(0, 0, 0, 0.9), 0 0 16px rgba(18, 7, 10, 0.65) !important;\n}\nhtml body .luc-side-attrib {\n  color: #D8A5A0 !important;\n  background: none !important;\n  -webkit-text-fill-color: #D8A5A0 !important;\n  font: 500 12px/1.8 \"STKaiti\", \"KaiTi\", \"Microsoft YaHei\", serif !important;\n  letter-spacing: 0.08em !important;\n  text-shadow: 0 1px 9px rgba(0, 0, 0, 0.9) !important;\n}\nhtml body .luc-side-id {\n  color: #A79599 !important;\n  letter-spacing: 0.14em !important;\n}\nhtml body .luc-side-id .luc-side-lamp {\n  background: radial-gradient(circle at 35% 30%, #FFE1E6, #C94F5C 60%, #7C2332) !important;\n  box-shadow: 0 0 7px rgba(201, 79, 92, 0.85) !important;\n}\nhtml body .luc-side-deco::after {\n  background: repeating-linear-gradient(90deg, rgba(216, 165, 160, 0.42) 0 2px, rgba(0, 0, 0, 0) 2px 6px) !important;\n}\nhtml body .luc-wall-btn {\n  background: rgba(58, 27, 34, 0.74) !important;\n  color: #E8B4B0 !important;\n  border: 1px solid rgba(216, 165, 160, 0.38) !important;\n  box-shadow: 0 6px 16px -10px rgba(0, 0, 0, 0.85), inset 0 1px 0 rgba(255, 225, 230, 0.07) !important;\n  backdrop-filter: blur(8px) saturate(120%) !important;\n  -webkit-backdrop-filter: blur(8px) saturate(120%) !important;\n}\nhtml body .luc-wall-btn:hover {\n  background: rgba(77, 34, 45, 0.92) !important;\n  border-color: rgba(232, 180, 176, 0.68) !important;\n  color: #FFE1E6 !important;\n}\n\n/* ---- conversation header / right-side rail ------------------------------- */\nhtml body .an3WzG_header {\n  background: linear-gradient(90deg, rgba(26, 11, 16, 0.96) 0%, rgba(26, 11, 16, 0.86) 55%, rgba(26, 11, 16, 0.68) 100%) !important;\n  border-bottom: 1px solid rgba(216, 165, 160, 0.20) !important;\n  box-shadow: 0 10px 30px -24px rgba(0, 0, 0, 0.8), inset 0 1px 0 rgba(255, 225, 230, 0.05) !important;\n  backdrop-filter: blur(14px) saturate(115%) !important;\n  -webkit-backdrop-filter: blur(14px) saturate(115%) !important;\n}\nhtml body .an3WzG_crumb,\nhtml body .an3WzG_crumbCurrent,\nhtml body .an3WzG_crumbSep,\nhtml body .an3WzG_tab,\nhtml body .an3WzG_tabActive {\n  color: #F5E6E8 !important;\n}\nhtml body button.an3WzG_crumb:hover,\nhtml body .an3WzG_headerActions button:hover,\nhtml body .an3WzG_headerUtilities button:hover,\nhtml body .an3WzG_headerCorner button:hover {\n  background: rgba(58, 27, 34, 0.78) !important;\n}\nhtml body .an3WzG_headerActions button,\nhtml body .an3WzG_headerUtilities button,\nhtml body .an3WzG_headerCorner button,\nhtml body .an3WzG_header svg {\n  color: #E8B4B0 !important;\n}\nhtml body .an3WzG_headerActions .dscfja_label {\n  background: rgba(58, 27, 34, 0.92) !important;\n  color: #FFE1E6 !important;\n  border: 1px solid rgba(216, 165, 160, 0.30) !important;\n  box-shadow: none !important;\n}\nhtml body .an3WzG_headerActions .dscfja_label svg,\nhtml body .an3WzG_headerActions .dscfja_icon {\n  color: #E8B4B0 !important;\n  fill: currentColor !important;\n}\nhtml body .an3WzG_tabActive::after {\n  background: #C94F5C !important;\n}\nhtml[data-windows-titlebar] .mP3x-q_frame,\nhtml[data-windows-titlebar] .mP3x-q_frame::before {\n  background: transparent !important;\n}\nhtml body [data-sidebar-right-guide-entry] {\n  background: rgba(26, 11, 16, 0.92) !important;\n  border-color: rgba(216, 165, 160, 0.20) !important;\n  color: #F5E6E8 !important;\n}\nhtml body [data-sidebar-right-guide-entry]:hover,\nhtml body [data-sidebar-right-guide-entry][aria-expanded=\"true\"] {\n  background: #3A1B22 !important;\n}\n\n/* ---- empty state: the commander's promise under the rose-gold ring -------- */\nhtml body .WOwLGG_fishHitbox {\n  display: block !important;\n  width: 54px !important;\n  height: 54px !important;\n  border-radius: 50% !important;\n  border: 1px solid rgba(216, 165, 160, 0.55) !important;\n  box-shadow: 0 0 0 3px rgba(58, 27, 34, 0.72), 0 12px 28px -14px rgba(0, 0, 0, 0.85) !important;\n  background-size: cover !important;\n  background-position: center 28% !important;\n  overflow: hidden !important;\n}\nhtml body .WOwLGG_titleGroup > span:first-child::after {\n  content: \"我会记得你，直到红莲熄灭的那一天\" !important;\n  font-family: \"Source Han Serif SC\", \"Noto Serif SC\", \"STSong\", \"SimSun\", \"Microsoft YaHei\", serif !important;\n  font-weight: 600 !important;\n  font-size: 24px !important;\n  line-height: 36px !important;\n  letter-spacing: 0.04em !important;\n  color: #FFE1E6 !important;\n  -webkit-text-fill-color: #FFE1E6 !important;\n  text-shadow: 0 2px 16px rgba(0, 0, 0, 0.86), 0 0 24px rgba(201, 79, 92, 0.38) !important;\n  animation: none !important;\n}\nhtml body .WOwLGG_fishHitbox:hover {\n  animation: none !important;\n  box-shadow: 0 0 0 3px rgba(58, 27, 34, 0.72), 0 0 22px -4px rgba(201, 79, 92, 0.7) !important;\n}\nhtml body .WOwLGG_previewBadge {\n  background: rgba(58, 27, 34, 0.84) !important;\n  color: #D8A5A0 !important;\n  border: 1px solid rgba(216, 165, 160, 0.32) !important;\n  box-shadow: none !important;\n}\n\n/* ---- menus & popovers ---------------------------------------------------- */\nhtml body [role=\"menu\"],\nhtml body [role=\"listbox\"] {\n  color: #F5E6E8 !important;\n  background-color: #211017 !important;\n  border-color: rgba(216, 165, 160, 0.25) !important;\n  color-scheme: dark !important;\n}\nhtml body [role=\"menu\"] [role=\"menuitem\"],\nhtml body [role=\"menu\"] [role=\"menuitem\"] *,\nhtml body [role=\"menu\"] [role=\"option\"],\nhtml body [role=\"menu\"] [role=\"option\"] *,\nhtml body [role=\"menu\"] [role=\"menuitemradio\"],\nhtml body [role=\"menu\"] [role=\"menuitemradio\"] *,\nhtml body [role=\"menu\"] [role=\"menuitemcheckbox\"],\nhtml body [role=\"menu\"] [role=\"menuitemcheckbox\"] * {\n  color: #F5E6E8 !important;\n}\nhtml body [role=\"menu\"] svg,\nhtml body [role=\"listbox\"] svg {\n  fill: currentColor !important;\n  color: #E8B4B0 !important;\n}\n\n/* ---- message bubbles: wine glass with a rose-gold rim -------------------- */\nhtml body [data-message-bubble] {\n  color: #FFE1E6 !important;\n  animation: luc-bub-in 0.42s cubic-bezier(0.2, 0.7, 0.3, 1) both !important;\n}\n@keyframes luc-bub-in {\n  from { opacity: 0; transform: translateY(4px); }\n  to { opacity: 1; transform: none; }\n}\nhtml body [data-message-bubble]::before,\nhtml body[data-ds-dark-theme] [data-message-bubble]::before {\n  background: linear-gradient(140deg, #E8B4B0 0%, #C94F5C 46%, #6D2433 100%) !important;\n  filter: drop-shadow(0 0 7px rgba(201, 79, 92, 0.5)) drop-shadow(0 0 15px rgba(201, 79, 92, 0.20)) !important;\n}\nhtml body [data-message-bubble]::after,\nhtml body[data-ds-dark-theme] [data-message-bubble]::after {\n  color: rgba(245, 230, 232, 0.36) !important;\n  background:\n    linear-gradient(165deg, rgba(58, 27, 34, 0.975), rgba(42, 19, 26, 0.965) 55%, rgba(26, 11, 16, 0.98)) !important;\n}\nhtml body[data-ds-dark-theme] [data-message-bubble]::after {\n  color: rgba(245, 230, 232, 0.36) !important;\n}\n\n/* ---- composer / bottom bar ------------------------------------------------ */\n/* Only the conversation pages carry the three dock cards.  The new-session hero\n   has just the composer; giving its wrapper the bottom band makes a heavy black\n   rectangle under the input, so tie the band to the actual Lucia dock. */\nhtml body :has(> [data-composer-dock] .luc-dock) {\n  background: linear-gradient(180deg, rgba(18, 7, 10, 0) 0%, rgba(18, 7, 10, 0.64) 28%, #12070A 76%) !important;\n  border-radius: 0 !important;\n}\nhtml body [data-composer-dock] {\n  background: transparent !important;\n}\nhtml body :is(\n  [data-composer-card],\n  [data-composer-seat] [class*=\"_card\"],\n  [data-conversation-region=\"composer\"] [class*=\"_card\"]\n),\nhtml body[data-luc-glass] :is(\n  [data-composer-card],\n  [data-composer-seat] [class*=\"_card\"],\n  [data-conversation-region=\"composer\"] [class*=\"_card\"]\n) {\n  background: #3A1B22 !important;\n  color: #FFE1E6 !important;\n  caret-color: #E8B4B0 !important;\n  border: 1px solid rgba(216, 165, 160, 0.35) !important;\n  border-radius: 20px !important;\n  box-shadow:\n    0 18px 42px -24px rgba(0, 0, 0, 0.92),\n    0 0 26px -18px rgba(201, 79, 92, 0.55),\n    inset 0 1px 0 rgba(255, 225, 230, 0.07) !important;\n  -webkit-backdrop-filter: blur(16px) saturate(120%) !important;\n  backdrop-filter: blur(16px) saturate(120%) !important;\n}\nhtml body :is(\n  [data-composer-card],\n  [data-composer-seat] [class*=\"_card\"],\n  [data-conversation-region=\"composer\"] [class*=\"_card\"]\n):focus-within {\n  border-color: rgba(216, 165, 160, 0.60) !important;\n  box-shadow:\n    0 20px 44px -24px rgba(0, 0, 0, 0.95),\n    0 0 30px -14px rgba(201, 79, 92, 0.68),\n    inset 0 1px 0 rgba(255, 225, 230, 0.10) !important;\n}\nhtml body :is(\n  [data-composer-card],\n  [data-composer-seat] [class*=\"_card\"],\n  [data-conversation-region=\"composer\"] [class*=\"_card\"]\n) [contenteditable=\"true\"],\nhtml body :is(\n  [data-composer-card],\n  [data-composer-seat] [class*=\"_card\"],\n  [data-conversation-region=\"composer\"] [class*=\"_card\"]\n) textarea,\nhtml body :is(\n  [data-composer-card],\n  [data-composer-seat] [class*=\"_card\"],\n  [data-conversation-region=\"composer\"] [class*=\"_card\"]\n) input {\n  color: #FFE1E6 !important;\n  -webkit-text-fill-color: #FFE1E6 !important;\n  caret-color: #E8B4B0 !important;\n}\nhtml body :is(\n  [data-composer-card],\n  [data-composer-seat] [class*=\"_card\"],\n  [data-conversation-region=\"composer\"] [class*=\"_card\"]\n) [class*=\"_placeholder\"],\nhtml body :is(\n  [data-composer-card],\n  [data-composer-seat] [class*=\"_card\"],\n  [data-conversation-region=\"composer\"] [class*=\"_card\"]\n) [contenteditable=\"true\"]:empty::before,\nhtml body :is(\n  [data-composer-card],\n  [data-composer-seat] [class*=\"_card\"],\n  [data-conversation-region=\"composer\"] [class*=\"_card\"]\n) textarea::placeholder {\n  color: rgba(255, 225, 230, 0.58) !important;\n  -webkit-text-fill-color: rgba(255, 225, 230, 0.58) !important;\n}\nhtml body :is(\n  [data-composer-card],\n  [data-composer-seat] [class*=\"_card\"],\n  [data-conversation-region=\"composer\"] [class*=\"_card\"]\n) button {\n  background: rgba(58, 27, 34, 0.72) !important;\n  color: #E8B4B0 !important;\n  border: 1px solid rgba(216, 165, 160, 0.28) !important;\n  box-shadow: none !important;\n}\nhtml body :is(\n  [data-composer-card],\n  [data-composer-seat] [class*=\"_card\"],\n  [data-conversation-region=\"composer\"] [class*=\"_card\"]\n) button:hover {\n  background: rgba(201, 79, 92, 0.20) !important;\n  border-color: rgba(216, 165, 160, 0.55) !important;\n  color: #FFE1E6 !important;\n}\nhtml body :is(\n  [data-composer-card],\n  [data-composer-seat] [class*=\"_card\"],\n  [data-conversation-region=\"composer\"] [class*=\"_card\"]\n) button[class*=\"_primary\"],\nhtml body :is(\n  [data-composer-card],\n  [data-composer-seat] [class*=\"_card\"],\n  [data-conversation-region=\"composer\"] [class*=\"_card\"]\n) button[type=\"submit\"] {\n  background: linear-gradient(135deg, #D26470 0%, #C94F5C 45%, #8E2D3B 100%) !important;\n  color: #FFE1E6 !important;\n  border-color: transparent !important;\n  box-shadow: 0 8px 22px -10px rgba(201, 79, 92, 0.65) !important;\n}\nhtml body :is(\n  [data-composer-card],\n  [data-composer-seat] [class*=\"_card\"],\n  [data-conversation-region=\"composer\"] [class*=\"_card\"]\n) svg {\n  color: #E8B4B0 !important;\n  fill: currentColor !important;\n}\nhtml body :is(\n  [data-composer-card],\n  [data-composer-seat] [class*=\"_card\"],\n  [data-conversation-region=\"composer\"] [class*=\"_card\"]\n) button[class*=\"_primary\"] svg,\nhtml body :is(\n  [data-composer-card],\n  [data-composer-seat] [class*=\"_card\"],\n  [data-conversation-region=\"composer\"] [class*=\"_card\"]\n) button[type=\"submit\"] svg {\n  color: #FFE1E6 !important;\n}\n\n/* ---- dock cards ----------------------------------------------------------- */\nhtml body .luc-pan,\nhtml body .luc-win,\nhtml body[data-luc-glass] .luc-pan,\nhtml body[data-luc-glass] .luc-win {\n  background: linear-gradient(150deg, rgba(58, 27, 34, 0.975) 0%, rgba(43, 19, 27, 0.965) 55%, rgba(26, 11, 16, 0.975) 100%) !important;\n  color: #FFE1E6 !important;\n  border: 1px solid rgba(216, 165, 160, 0.35) !important;\n  border-radius: 14px !important;\n  box-shadow:\n    0 18px 42px -24px rgba(0, 0, 0, 0.92),\n    0 0 26px -18px rgba(201, 79, 92, 0.42),\n    inset 0 1px 0 rgba(255, 225, 230, 0.07) !important;\n  -webkit-backdrop-filter: none !important;\n  backdrop-filter: none !important;\n  overflow: hidden !important;\n}\nhtml body .luc-pan::after,\nhtml body .luc-win::after {\n  display: none !important;\n}\nhtml body[data-luc-glass=\"liquid\"] .luc-pan,\nhtml body[data-luc-glass=\"liquid\"] .luc-win {\n  background: linear-gradient(155deg, rgba(50, 23, 30, 0.90) 0%, rgba(34, 14, 21, 0.82) 52%, rgba(26, 11, 16, 0.78) 100%) !important;\n  border: 1px solid rgba(216, 165, 160, 0.55) !important;\n  border-radius: 20px !important;\n  -webkit-backdrop-filter: blur(16px) saturate(135%) !important;\n  backdrop-filter: blur(16px) saturate(135%) !important;\n  box-shadow:\n    0 22px 50px -26px rgba(0, 0, 0, 0.92),\n    inset 0 1px 1px rgba(255, 225, 230, 0.50),\n    inset 0 -2px 10px rgba(201, 79, 92, 0.24),\n    0 0 28px -16px rgba(232, 180, 176, 0.36) !important;\n}\nhtml body .luc-pan-bar,\nhtml body .luc-bar {\n  background: linear-gradient(90deg, rgba(58, 27, 34, 0.92) 0%, rgba(43, 19, 27, 0.92) 52%, rgba(26, 11, 16, 0.94) 100%) !important;\n  border-bottom: 1px solid rgba(201, 79, 92, 0.35) !important;\n  box-shadow: inset 0 1px 0 rgba(255, 225, 230, 0.08) !important;\n  color: #FFE1E6 !important;\n}\nhtml body[data-luc-glass=\"liquid\"] .luc-pan-bar,\nhtml body[data-luc-glass=\"liquid\"] .luc-bar {\n  background: transparent !important;\n  border-bottom: 0 !important;\n  box-shadow: none !important;\n  color: #FFE1E6 !important;\n}\nhtml body .luc-title,\nhtml body .luc-bar .luc-title,\nhtml body[data-luc-glass=\"liquid\"] .luc-title {\n  color: #FFE1E6 !important;\n  text-shadow: none !important;\n  letter-spacing: 0.05em !important;\n}\nhtml body .luc-pan-bar .luc-btns span,\nhtml body .luc-bar .luc-btns span {\n  background: rgba(58, 27, 34, 0.55) !important;\n  color: rgba(255, 225, 230, 0.72) !important;\n  border-color: rgba(216, 165, 160, 0.22) !important;\n  box-shadow: none !important;\n}\nhtml body .luc-pan-dot {\n  background: linear-gradient(135deg, #FFE1E6 0%, #E8B4B0 42%, #C94F5C 100%) !important;\n  box-shadow: 0 0 8px rgba(201, 79, 92, 0.6) !important;\n}\nhtml body .luc-well {\n  background: #1A0B10 !important;\n  border: 2px solid rgba(216, 165, 160, 0.60) !important;\n  clip-path: circle(50% at 50% 50%) !important;\n  box-shadow: 0 0 0 3px rgba(58, 27, 34, 0.65), 0 8px 22px -10px rgba(0, 0, 0, 0.9), 0 0 18px -10px rgba(201, 79, 92, 0.55) !important;\n}\nhtml body .luc-well .luc-shot {\n  filter: saturate(0.92) contrast(1.04) sepia(0.10) !important;\n}\nhtml body .luc-well:focus-visible {\n  outline: 2px solid #E8B4B0 !important;\n  outline-offset: 2px !important;\n}\nhtml body .luc-name {\n  font-family: \"Source Han Serif SC\", \"Noto Serif SC\", \"STSong\", \"SimSun\", \"Microsoft YaHei\", serif !important;\n  font-size: 18px !important;\n  font-weight: 700 !important;\n  letter-spacing: 0.06em !important;\n  background-image: linear-gradient(95deg, #FFE1E6 0%, #F5E6E8 34%, #E8B4B0 68%, #D8A5A0 100%) !important;\n  -webkit-background-clip: text !important;\n  background-clip: text !important;\n  color: transparent !important;\n  -webkit-text-fill-color: transparent !important;\n  filter: none !important;\n}\nhtml body .luc-id {\n  color: #FFE1E6 !important;\n  font-weight: 500 !important;\n  line-height: 1.6 !important;\n  letter-spacing: 0.025em !important;\n  text-shadow: 0 1px 8px rgba(0, 0, 0, 0.35) !important;\n}\nhtml body .luc-slogan {\n  color: #A79599 !important;\n  font: 400 9.5px/1.5 \"Microsoft YaHei\", \"PingFang SC\", sans-serif !important;\n  letter-spacing: 0.09em !important;\n  text-shadow: none !important;\n}\nhtml body .luc-stats {\n  color: #A79599 !important;\n}\nhtml body .luc-stats b,\nhtml body .luc-pct {\n  color: #E8B4B0 !important;\n}\nhtml body .luc-sep {\n  color: rgba(167, 149, 153, 0.55) !important;\n}\nhtml body .luc-ctx {\n  color: #A79599 !important;\n}\nhtml body .luc-track {\n  background: rgba(26, 11, 16, 0.88) !important;\n  border: 1px solid rgba(216, 165, 160, 0.18) !important;\n  box-shadow: none !important;\n}\nhtml body .luc-track i.on {\n  background: linear-gradient(90deg, #C94F5C 0%, #D8A5A0 60%, #E8B4B0 100%) !important;\n  box-shadow: 0 0 8px rgba(201, 79, 92, 0.55) !important;\n}\n/* The live context meter is one continuous bar (not the legacy segmented `.on` cells):\n   give it exactly the weather/day line's rose-gold fill and glow. */\nhtml body .luc-ctx .luc-track > i {\n  background: linear-gradient(90deg, #C94F5C 0%, #D8A5A0 60%, #E8B4B0 100%) !important;\n  box-shadow: 0 0 8px rgba(201, 79, 92, 0.55) !important;\n}\nhtml body .luc-dial {\n  margin-top: 4px !important;\n  padding: 4px 13px !important;\n  color: #FFE1E6 !important;\n  background: rgba(58, 27, 34, 0.80) !important;\n  border: 1px solid rgba(216, 165, 160, 0.44) !important;\n  border-radius: 999px !important;\n  box-shadow: inset 0 1px 0 rgba(255, 225, 230, 0.07) !important;\n  font: 600 11.5px/1.35 \"Microsoft YaHei\", Tahoma, sans-serif !important;\n  letter-spacing: 0.08em !important;\n}\nhtml body .luc-dial:hover {\n  background: rgba(201, 79, 92, 0.22) !important;\n  border-color: rgba(232, 180, 176, 0.68) !important;\n  color: #FFE1E6 !important;\n}\nhtml body .luc-dial:active {\n  transform: translateY(1px) !important;\n  border-color: rgba(232, 180, 176, 0.68) !important;\n  box-shadow: none !important;\n}\nhtml body .luc-dial.is-on {\n  color: #FFE1E6 !important;\n  background: linear-gradient(135deg, #C94F5C 0%, #8E2D3B 100%) !important;\n  border-color: transparent !important;\n  box-shadow: 0 6px 18px -10px rgba(201, 79, 92, 0.8) !important;\n}\nhtml body .luc-dial:focus-visible {\n  outline: 2px solid #E8B4B0 !important;\n  outline-offset: 2px !important;\n}\nhtml body .luc-led {\n  background: linear-gradient(135deg, #E8B4B0 0%, #D8A5A0 55%, #C94F5C 100%) !important;\n  box-shadow: 0 0 8px rgba(232, 180, 176, 0.55) !important;\n}\nhtml body .luc-led.is-busy {\n  background: linear-gradient(135deg, #FFE1E6 0%, #C94F5C 60%, #8E2D3B 100%) !important;\n  box-shadow: 0 0 8px rgba(201, 79, 92, 0.65) !important;\n}\nhtml body .luc-led.is-offline {\n  background: linear-gradient(135deg, #8B6B72, #52303A) !important;\n  box-shadow: none !important;\n}\n\n/* ---- calendar + weather card ---------------------------------------------- */\nhtml body .luc-clock {\n  background: linear-gradient(125deg, #FFE1E6 0%, #E8B4B0 48%, #D8A5A0 100%) !important;\n  -webkit-background-clip: text !important;\n  background-clip: text !important;\n  color: transparent !important;\n  -webkit-text-fill-color: transparent !important;\n  filter: drop-shadow(0 2px 10px rgba(0, 0, 0, 0.55)) !important;\n}\nhtml body .luc-clock-date {\n  color: #A79599 !important;\n}\nhtml body .luc-daybar {\n  background: rgba(26, 11, 16, 0.8) !important;\n  border: 1px solid rgba(216, 165, 160, 0.20) !important;\n}\nhtml body .luc-daybar i {\n  background: linear-gradient(90deg, #C94F5C 0%, #D8A5A0 60%, #E8B4B0 100%) !important;\n  box-shadow: 0 0 8px rgba(201, 79, 92, 0.55) !important;\n}\nhtml body .luc-cal-head,\nhtml body .luc-cal-day {\n  color: #FFE1E6 !important;\n}\nhtml body .luc-cal-meta b {\n  color: #F5E6E8 !important;\n}\nhtml body .luc-cal-meta i {\n  color: #A79599 !important;\n}\nhtml body .luc-cal-grid b {\n  color: #A79599 !important;\n}\nhtml body .luc-cal-grid i {\n  color: #F5E6E8 !important;\n}\nhtml body .luc-cal-grid i.out {\n  color: #6F505A !important;\n}\nhtml body .luc-cal-grid i.now {\n  background: #C94F5C !important;\n  color: #FFE1E6 !important;\n  box-shadow: 0 0 0 1px rgba(255, 225, 230, 0.28) inset !important;\n}\nhtml body .luc-cal-scroll::-webkit-scrollbar-track {\n  background: #241016 !important;\n  border-left: 1px solid rgba(216, 165, 160, 0.15) !important;\n}\nhtml body .luc-cal-scroll::-webkit-scrollbar-thumb {\n  background: #5A2834 !important;\n  border: 1px solid rgba(216, 165, 160, 0.15) !important;\n}\nhtml body .luc-wx {\n  border-top: 1px solid rgba(216, 165, 160, 0.20) !important;\n}\nhtml body .luc-wx-ico {\n  color: #E8B4B0 !important;\n}\nhtml body .luc-wx-temp {\n  color: #FFE1E6 !important;\n}\nhtml body .luc-wx-txt b {\n  color: #FFE1E6 !important;\n}\nhtml body .luc-wx-txt i {\n  color: #A79599 !important;\n}\n\n/* ---- right quote card: 誓言 ------------------------------------------------- */\nhtml body .luc-quote p {\n  font-family: \"Source Han Serif SC\", \"Noto Serif SC\", \"STKaiti\", \"KaiTi\", \"SimSun\", serif !important;\n  font-size: 15.5px !important;\n  font-weight: 500 !important;\n  line-height: 1.85 !important;\n  letter-spacing: 0.035em !important;\n  color: #FFE1E6 !important;\n  -webkit-text-fill-color: #FFE1E6 !important;\n  text-shadow: 0 1px 10px rgba(0, 0, 0, 0.35) !important;\n}\nhtml body .luc-quote-by {\n  color: #D8A5A0 !important;\n  font-family: \"STKaiti\", \"KaiTi\", \"Microsoft YaHei\", serif !important;\n  letter-spacing: 0.10em !important;\n}\nhtml body .luc-quote-dots i {\n  background: rgba(216, 165, 160, 0.25) !important;\n}\nhtml body .luc-quote-dots i.on {\n  background: #E8B4B0 !important;\n  box-shadow: 0 0 6px rgba(232, 180, 176, 0.65) !important;\n}\nhtml body .luc-quote-pan .luc-pan-bar {\n  color: #FFE1E6 !important;\n}\nhtml body .luc-bal {\n  color: #FFE1E6 !important;\n  background: rgba(58, 27, 34, 0.82) !important;\n  border: 1px solid rgba(216, 165, 160, 0.28) !important;\n  box-shadow: none !important;\n}\nhtml body .luc-bal[data-ok=\"0\"] {\n  color: #A79599 !important;\n  background: rgba(58, 27, 34, 0.5) !important;\n}\n\n/* ---- wallpaper / avatar manager ------------------------------------------- */\nhtml body .luc-lib-mask {\n  position: fixed !important;\n  inset: 0 !important;\n  z-index: 9999 !important;\n  display: flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  background: rgba(18, 7, 10, 0.68) !important;\n  -webkit-backdrop-filter: blur(6px) !important;\n  backdrop-filter: blur(6px) !important;\n}\nhtml body .luc-lib-panel {\n  width: min(440px, 92vw) !important;\n  max-height: 74vh !important;\n  display: flex !important;\n  flex-direction: column !important;\n  overflow: hidden !important;\n  border-radius: 14px !important;\n  background: linear-gradient(165deg, #2A1219 0%, #1A0B10 60%, #15090D 100%) !important;\n  color: #FFE1E6 !important;\n  border: 1px solid rgba(216, 165, 160, 0.38) !important;\n  box-shadow: 0 30px 80px -28px rgba(0, 0, 0, 0.96), 0 0 40px -20px rgba(201, 79, 92, 0.5) !important;\n  font-family: \"Microsoft YaHei\", \"PingFang SC\", sans-serif !important;\n}\nhtml body .luc-lib-head {\n  display: flex !important;\n  align-items: center !important;\n  justify-content: space-between !important;\n  padding: 12px 16px !important;\n  font-weight: 700 !important;\n  background: linear-gradient(90deg, #3A1B22 0%, #2A1118 55%, #1A0B10 100%) !important;\n  border-bottom: 1px solid rgba(201, 79, 92, 0.35) !important;\n  color: #FFE1E6 !important;\n}\nhtml body .luc-lib-title {\n  font-size: 14px !important;\n  color: #FFE1E6 !important;\n  font-family: \"Source Han Serif SC\", \"Noto Serif SC\", \"SimSun\", serif !important;\n  letter-spacing: 0.10em !important;\n}\nhtml body .luc-lib-close {\n  width: 24px !important;\n  height: 24px !important;\n  flex: 0 0 24px !important;\n  border: 0 !important;\n  border-radius: 50% !important;\n  cursor: pointer !important;\n  font-size: 13px !important;\n  line-height: 1 !important;\n  background: rgba(58, 27, 34, 0.8) !important;\n  color: #E8B4B0 !important;\n}\nhtml body .luc-lib-close:hover {\n  background: #C94F5C !important;\n  color: #FFE1E6 !important;\n}\nhtml body .luc-lib-tab {\n  border: 0 !important;\n  padding: 5px 12px !important;\n  border-radius: 8px !important;\n  background: transparent !important;\n  cursor: pointer !important;\n  font-size: 12px !important;\n  color: #A79599 !important;\n}\nhtml body .luc-lib-tab:hover {\n  background: rgba(58, 27, 34, 0.65) !important;\n  color: #FFE1E6 !important;\n}\nhtml body .luc-lib-tab.is-on {\n  background: linear-gradient(135deg, #C94F5C, #8E2D3B) !important;\n  color: #FFE1E6 !important;\n}\nhtml body .luc-lib-row {\n  display: flex !important;\n  align-items: center !important;\n  gap: 10px !important;\n  padding: 8px 10px !important;\n  border-radius: 10px !important;\n  background: rgba(58, 27, 34, 0.62) !important;\n  border: 1px solid rgba(216, 165, 160, 0.20) !important;\n  box-shadow: none !important;\n  color: #F5E6E8 !important;\n}\nhtml body .luc-lib-name {\n  flex: 1 1 auto !important;\n  font-size: 12px !important;\n  overflow: hidden !important;\n  text-overflow: ellipsis !important;\n  white-space: nowrap !important;\n  color: #F5E6E8 !important;\n}\nhtml body .luc-lib-thumb {\n  width: 38px !important;\n  height: 38px !important;\n  flex: 0 0 38px !important;\n  border-radius: 50% !important;\n  object-fit: cover !important;\n  box-shadow: 0 0 0 2px rgba(216, 165, 160, 0.55) !important;\n}\nhtml body .luc-lib-tag {\n  width: 38px !important;\n  height: 38px !important;\n  flex: 0 0 38px !important;\n  display: flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  border-radius: 10px !important;\n  font-size: 10px !important;\n  background: linear-gradient(135deg, #3A1B22 0%, #6A2534 60%, #C94F5C 100%) !important;\n  color: #FFE1E6 !important;\n}\nhtml body .luc-lib-del {\n  border: 0 !important;\n  font-size: 11px !important;\n  padding: 4px 10px !important;\n  border-radius: 8px !important;\n  cursor: pointer !important;\n  background: rgba(201, 79, 92, 0.16) !important;\n  color: #E8B4B0 !important;\n}\nhtml body .luc-lib-del:hover {\n  background: #C94F5C !important;\n  color: #FFE1E6 !important;\n}\nhtml body .luc-lib-add {\n  width: 100% !important;\n  padding: 8px !important;\n  border-radius: 10px !important;\n  font-size: 12px !important;\n  cursor: pointer !important;\n  background: rgba(58, 27, 34, 0.54) !important;\n  border: 1px dashed rgba(216, 165, 160, 0.48) !important;\n  color: #E8B4B0 !important;\n}\nhtml body .luc-lib-add:hover {\n  background: rgba(201, 79, 92, 0.20) !important;\n  border-color: #D8A5A0 !important;\n}\nhtml body .luc-lib-empty {\n  padding: 20px !important;\n  text-align: center !important;\n  font-size: 12px !important;\n  color: #A79599 !important;\n}\nhtml body .luc-lib-tabs {\n  display: flex !important;\n  gap: 6px !important;\n  padding: 10px 14px 0 !important;\n}\nhtml body .luc-lib-body {\n  padding: 10px 14px !important;\n  overflow: auto !important;\n  display: flex !important;\n  flex-direction: column !important;\n  gap: 8px !important;\n  flex: 1 1 auto !important;\n}\nhtml body .luc-lib-foot {\n  padding: 10px 14px 14px !important;\n}\n\n/* ---- settings dialog + this theme's section ------------------------------- */\nhtml body .luc-panel-skin,\nhtml body[data-ds-dark-theme] .luc-panel-skin {\n  background: linear-gradient(165deg, #2E121A 0%, #1A0B10 56%, #12070A 100%) !important;\n  color: #F5E6E8 !important;\n  border: 1px solid rgba(216, 165, 160, 0.38) !important;\n  border-radius: 16px !important;\n  box-shadow: 0 30px 80px -30px rgba(0, 0, 0, 0.95), 0 0 40px -24px rgba(201, 79, 92, 0.5) !important;\n  overflow: hidden !important;\n  --dsw-alias-bg-base: #1A0B10 !important;\n  --dsw-alias-bg-layer-1: #241016 !important;\n  --dsw-alias-bg-layer-2: #2F151D !important;\n  --dsw-alias-bg-layer-3: #3A1B22 !important;\n  --dsw-alias-bg-layer-4: #1A0B10 !important;\n  --dsw-alias-label-primary: #F5E6E8 !important;\n  --dsw-alias-label-secondary: #D8A5A0 !important;\n  --dsw-alias-label-tertiary: #A79599 !important;\n  --dsw-alias-border-l1: rgba(216, 165, 160, 0.22) !important;\n  --dsw-alias-border-l2: rgba(216, 165, 160, 0.40) !important;\n  --dsw-alias-brand-primary: #C94F5C !important;\n  --dsw-radius-sm: 8px !important;\n  --dsw-radius-md: 10px !important;\n  --dsw-radius-lg: 15px !important;\n}\nhtml body .luc-panel-skin * {\n  color-scheme: dark !important;\n}\nhtml body .luc-panel-skin .AnXs9G_header,\nhtml body .luc-panel-skin .AnXs9G_nav,\nhtml body .luc-panel-skin .AnXs9G_options,\nhtml body .luc-panel-skin .AnXs9G_panel {\n  background: transparent !important;\n  color: #F5E6E8 !important;\n}\nhtml body .luc-panel-skin .AnXs9G_header {\n  background: linear-gradient(90deg, #3A1B22 0%, #281018 55%, #1A0B10 100%) !important;\n  color: #FFE1E6 !important;\n  border-bottom: 1px solid rgba(201, 79, 92, 0.35) !important;\n  box-shadow: inset 0 1px 0 rgba(255, 225, 230, 0.07) !important;\n}\nhtml body .luc-panel-skin .AnXs9G_close {\n  color: #E8B4B0 !important;\n  background: rgba(58, 27, 34, 0.58) !important;\n  border-radius: 8px !important;\n}\nhtml body .luc-panel-skin .AnXs9G_close:hover {\n  background: #C94F5C !important;\n  color: #FFE1E6 !important;\n}\nhtml body .luc-panel-skin .AnXs9G_header button {\n  background: rgba(58, 27, 34, 0.78) !important;\n  color: #E8B4B0 !important;\n  border: 1px solid rgba(216, 165, 160, 0.35) !important;\n  border-radius: 8px !important;\n  box-shadow: none !important;\n}\nhtml body .luc-panel-skin .AnXs9G_header button:hover {\n  background: rgba(201, 79, 92, 0.24) !important;\n  color: #FFE1E6 !important;\n}\nhtml body .luc-panel-skin {\n  scrollbar-color: #5A2834 #1A0B10 !important;\n  scrollbar-width: thin;\n}\nhtml body .luc-panel-skin *::-webkit-scrollbar {\n  width: 8px !important;\n  height: 8px !important;\n}\nhtml body .luc-panel-skin *::-webkit-scrollbar-track {\n  background: #1A0B10 !important;\n}\nhtml body .luc-panel-skin *::-webkit-scrollbar-thumb {\n  background: #5A2834 !important;\n  border: 2px solid #1A0B10 !important;\n  border-radius: 999px !important;\n}\nhtml body .luc-panel-skin .AnXs9G_nav {\n  border-right: 1px solid rgba(216, 165, 160, 0.16) !important;\n}\nhtml body .luc-panel-skin .AnXs9G_navCell {\n  background: transparent !important;\n  color: #C7B2B6 !important;\n  border-radius: 9px !important;\n  box-shadow: none !important;\n  margin: 2px 6px !important;\n}\nhtml body .luc-panel-skin .AnXs9G_navCell:hover {\n  background: rgba(201, 79, 92, 0.20) !important;\n  color: #FFE1E6 !important;\n}\nhtml body .luc-panel-skin .AnXs9G_navCell.AnXs9G_active {\n  background: linear-gradient(90deg, rgba(201, 79, 92, 0.66), rgba(142, 45, 59, 0.46)) !important;\n  color: #FFE1E6 !important;\n  box-shadow: inset 3px 0 0 #E8B4B0, 0 6px 18px -12px rgba(201, 79, 92, 0.8) !important;\n}\nhtml body .luc-panel-skin .AnXs9G_navIcon,\nhtml body .luc-panel-skin .AnXs9G_navTitle {\n  color: inherit !important;\n}\nhtml body .luc-panel-skin .AnXs9G_options [class*=\"_card\"],\nhtml body .luc-panel-skin .AnXs9G_options > div {\n  background: linear-gradient(160deg, rgba(58, 27, 34, 0.86), rgba(32, 14, 20, 0.86)) !important;\n  border: 1px solid rgba(216, 165, 160, 0.20) !important;\n  border-radius: 13px !important;\n  box-shadow: 0 12px 30px -22px rgba(0, 0, 0, 0.95) !important;\n  color: #F5E6E8 !important;\n}\nhtml body .luc-panel-skin .AnXs9G_options [class*=\"_card\"] * {\n  color: inherit !important;\n}\nhtml body .luc-panel-skin .AnXs9G_options [class*=\"_primary\"],\nhtml body .luc-panel-skin .AnXs9G_options button[class*=\"_primary\"] {\n  background: linear-gradient(135deg, #C94F5C, #8E2D3B) !important;\n  color: #FFE1E6 !important;\n  border: 1px solid transparent !important;\n  border-radius: 9px !important;\n}\nhtml body .luc-panel-skin .AnXs9G_options button:not([class*=\"_primary\"]) {\n  background: rgba(58, 27, 34, 0.74) !important;\n  color: #E8B4B0 !important;\n  border: 1px solid rgba(216, 165, 160, 0.32) !important;\n  border-radius: 9px !important;\n}\nhtml body .luc-panel-skin .AnXs9G_options button:not([class*=\"_primary\"]):hover {\n  background: rgba(201, 79, 92, 0.24) !important;\n  color: #FFE1E6 !important;\n}\nhtml body .luc-panel-skin input:not([type=\"range\"]):not([type=\"checkbox\"]):not([type=\"radio\"]),\nhtml body .luc-panel-skin textarea {\n  background: #1A0B10 !important;\n  color: #FFE1E6 !important;\n  border: 1px solid rgba(216, 165, 160, 0.36) !important;\n  border-radius: 8px !important;\n  box-shadow: none !important;\n}\nhtml body .luc-panel-skin input::placeholder,\nhtml body .luc-panel-skin textarea::placeholder {\n  color: #A79599 !important;\n}\nhtml body .luc-panel-skin [class*=\"_switch_\"] [class*=\"_thumb_\"] {\n  background: #E8B4B0 !important;\n}\nhtml body .luc-panel-skin .AnXs9G_options [class*=\"_divider\"],\nhtml body .luc-panel-skin .AnXs9G_options hr {\n  background: rgba(216, 165, 160, 0.16) !important;\n  border-color: rgba(216, 165, 160, 0.16) !important;\n}\nhtml body .luc-set-sub,\nhtml body .luc-set-hint {\n  color: #A79599 !important;\n}\nhtml body .luc-set-row {\n  border-top: 1px solid rgba(216, 165, 160, 0.16) !important;\n}\nhtml body .luc-set-note {\n  background: rgba(201, 79, 92, 0.12) !important;\n  border: 1px solid rgba(201, 79, 92, 0.36) !important;\n  color: #FFE1E6 !important;\n}\nhtml body .luc-set-btn,\nhtml body .luc-set-seg-btn {\n  color: #E8B4B0 !important;\n  background: rgba(58, 27, 34, 0.74) !important;\n  border: 1px solid rgba(216, 165, 160, 0.36) !important;\n  border-radius: 8px !important;\n}\nhtml body .luc-set-btn:hover,\nhtml body .luc-set-seg-btn:hover {\n  background: rgba(201, 79, 92, 0.22) !important;\n  color: #FFE1E6 !important;\n}\nhtml body .luc-set-seg-btn.is-on {\n  color: #FFE1E6 !important;\n  background: linear-gradient(135deg, #C94F5C, #8E2D3B) !important;\n  border-color: transparent !important;\n}\nhtml body .luc-set-input {\n  color: #FFE1E6 !important;\n  background: #1A0B10 !important;\n  border: 1px solid rgba(216, 165, 160, 0.36) !important;\n  border-radius: 7px !important;\n}\nhtml body .luc-set-input:focus {\n  border-color: #E8B4B0 !important;\n  box-shadow: 0 0 0 2px rgba(201, 79, 92, 0.22) !important;\n}\nhtml body .luc-set-check {\n  color: #D8A5A0 !important;\n}\nhtml body .luc-set-check input {\n  accent-color: #C94F5C !important;\n}\nhtml body .luc-set text a {\n  color: #E8B4B0 !important;\n}\n\n/* ---- ACP (billion-context) panel ------------------------------------------ */\nhtml body .luc-acp {\n  background: linear-gradient(160deg, rgba(58, 27, 34, 0.86), rgba(26, 11, 16, 0.88)) !important;\n  border: 1px solid rgba(216, 165, 160, 0.26) !important;\n  color: #F5E6E8 !important;\n  box-shadow: none !important;\n}\nhtml body .luc-acp-tag {\n  background: rgba(201, 79, 92, 0.20) !important;\n  border-color: rgba(201, 79, 92, 0.45) !important;\n  color: #E8B4B0 !important;\n}\nhtml body .luc-acp-sub,\nhtml body .luc-acp-note,\nhtml body .luc-acp-val {\n  color: #A79599 !important;\n}\nhtml body .luc-acp-label,\nhtml body .luc-acp-check,\nhtml body .luc-acp-title {\n  color: #F5E6E8 !important;\n}\nhtml body .luc-acp-row {\n  border-top-color: rgba(216, 165, 160, 0.18) !important;\n}\nhtml body .luc-acp input[type=\"number\"] {\n  background: #1A0B10 !important;\n  border-color: rgba(216, 165, 160, 0.36) !important;\n  color: #FFE1E6 !important;\n}\nhtml body .luc-acp input[type=\"range\"],\nhtml body .luc-acp input[type=\"checkbox\"] {\n  accent-color: #C94F5C !important;\n}\nhtml body .luc-acp-btn {\n  background: rgba(58, 27, 34, 0.74) !important;\n  border-color: rgba(216, 165, 160, 0.38) !important;\n  color: #E8B4B0 !important;\n}\nhtml body .luc-acp-btn:hover {\n  background: rgba(201, 79, 92, 0.22) !important;\n  color: #FFE1E6 !important;\n}\nhtml body .luc-acp-btn.is-primary {\n  background: linear-gradient(135deg, #C94F5C, #8E2D3B) !important;\n  color: #FFE1E6 !important;\n  border-color: transparent !important;\n}\n\n/* ---- boot splash: wine veil, rose-gold wordmark --------------------------- */\nhtml body #luc-splash {\n  background: #12070A !important;\n}\nhtml body #luc-splash .luc-splash-media {\n  object-position: 48% 42% !important;\n  filter: brightness(0.92) contrast(1.04) saturate(0.96) !important;\n}\nhtml body #luc-splash .luc-splash-veil {\n  background:\n    linear-gradient(90deg, rgba(18, 7, 10, 0.86) 0%, rgba(18, 7, 10, 0.46) 34%, rgba(18, 7, 10, 0.02) 66%),\n    linear-gradient(0deg, rgba(18, 7, 10, 0.82) 0%, rgba(18, 7, 10, 0.16) 42%, rgba(18, 7, 10, 0) 68%) !important;\n}\nhtml body #luc-splash .luc-splash-copy {\n  color: #FFE1E6 !important;\n  text-shadow: 0 2px 18px rgba(18, 7, 10, 0.78), 0 0 24px rgba(201, 79, 92, 0.30) !important;\n}\nhtml body #luc-splash .luc-splash-copy .k {\n  color: #D8A5A0 !important;\n}\nhtml body #luc-splash .luc-splash-copy b span {\n  background: linear-gradient(140deg, #FFF1EB 0%, #E8B4B0 48%, #D8A5A0 100%) !important;\n  -webkit-background-clip: text !important;\n  background-clip: text !important;\n  color: transparent !important;\n  -webkit-text-fill-color: transparent !important;\n}\nhtml body #luc-splash .luc-splash-copy i {\n  color: #E8B4B0 !important;\n}\nhtml body #luc-splash .luc-splash-copy em {\n  color: #FFE1E6 !important;\n}\nhtml body #luc-splash .luc-splash-petals i {\n  background: linear-gradient(160deg, #FFE1E6, #C94F5C) !important;\n  box-shadow: 0 0 10px rgba(232, 180, 176, 0.40) !important;\n}\nhtml body #luc-splash .luc-splash-bloom {\n  background: radial-gradient(60% 52% at 56% 46%, rgba(255, 225, 230, 0.26), rgba(201, 79, 92, 0.12) 42%, rgba(18, 7, 10, 0) 76%) !important;\n}\n\n/* ---- liquid-glass composer (the clear Aemeath material, light Lucia ink) ---- */\nhtml body[data-luc-glass=\"liquid\"] :is(\n  [data-composer-card],\n  [data-composer-seat] [class*=\"_card\"],\n  [data-conversation-region=\"composer\"] [class*=\"_card\"]\n) [contenteditable=\"true\"],\nhtml body[data-luc-glass=\"liquid\"] :is(\n  [data-composer-card],\n  [data-composer-seat] [class*=\"_card\"],\n  [data-conversation-region=\"composer\"] [class*=\"_card\"]\n) textarea,\nhtml body[data-luc-glass=\"liquid\"] :is(\n  [data-composer-card],\n  [data-composer-seat] [class*=\"_card\"],\n  [data-conversation-region=\"composer\"] [class*=\"_card\"]\n) input {\n  color: #FFE1E6 !important;\n  -webkit-text-fill-color: #FFE1E6 !important;\n}\nhtml body[data-luc-glass=\"liquid\"] :is(\n  [data-composer-card],\n  [data-composer-seat] [class*=\"_card\"],\n  [data-conversation-region=\"composer\"] [class*=\"_card\"]\n) [class*=\"_placeholder\"],\nhtml body[data-luc-glass=\"liquid\"] :is(\n  [data-composer-card],\n  [data-composer-seat] [class*=\"_card\"],\n  [data-conversation-region=\"composer\"] [class*=\"_card\"]\n) [contenteditable=\"true\"]:empty::before,\nhtml body[data-luc-glass=\"liquid\"] :is(\n  [data-composer-card],\n  [data-composer-seat] [class*=\"_card\"],\n  [data-conversation-region=\"composer\"] [class*=\"_card\"]\n) textarea::placeholder {\n  color: rgba(255, 225, 230, 0.72) !important;\n  -webkit-text-fill-color: rgba(255, 225, 230, 0.72) !important;\n}\nhtml body[data-luc-glass=\"liquid\"] :is(\n  [data-composer-card],\n  [data-composer-seat] [class*=\"_card\"],\n  [data-conversation-region=\"composer\"] [class*=\"_card\"]\n) button svg {\n  color: inherit !important;\n}\nhtml body[data-luc-glass=\"liquid\"] :is(\n  [data-composer-card],\n  [data-composer-seat] [class*=\"_card\"],\n  [data-conversation-region=\"composer\"] [class*=\"_card\"]\n) button[class*=\"_primary\"] svg,\nhtml body[data-luc-glass=\"liquid\"] :is(\n  [data-composer-card],\n  [data-composer-seat] [class*=\"_card\"],\n  [data-conversation-region=\"composer\"] [class*=\"_card\"]\n) button[type=\"submit\"] svg {\n  color: #FFE1E6 !important;\n}\n\n@media (prefers-reduced-motion: reduce) {\n  html body [data-message-bubble] { animation: none !important; }\n}\n\n/* ---- liquid-glass mode: complete the Aemeath look on the whole dock ---------- */\n/* Same clear material, displacement and specular rim as Aemeath 1.9.16. */\nhtml body[data-luc-glass=\"liquid\"] .luc-pan,\nhtml body[data-luc-glass=\"liquid\"] .luc-win {\n  background: linear-gradient(160deg, rgba(255,255,255,.14), rgba(255,255,255,.03) 42%, rgba(190,230,255,.08) 100%) !important;\n  border: 1px solid rgba(255,255,255,.62) !important;\n  border-radius: 22px !important;\n  -webkit-backdrop-filter: url(#luc-liquid) blur(0.9px) saturate(165%) !important;\n  backdrop-filter: url(#luc-liquid) blur(0.9px) saturate(165%) !important;\n  box-shadow:\n    inset 0 1px 1px rgba(255,255,255,.9),\n    inset 0 -2px 8px rgba(120,160,220,.35),\n    inset 3px 0 8px rgba(255,255,255,.3),\n    inset -3px 0 8px rgba(143,220,240,.3),\n    0 18px 46px -22px rgba(10,20,40,.6),\n    0 0 32px -14px rgba(255,255,255,.85) !important;\n}\nhtml body[data-luc-glass=\"liquid\"] .luc-title {\n  color: #ffffff !important;\n  text-shadow: 0 1px 3px rgba(8,16,36,.55) !important;\n}\nhtml body[data-luc-glass=\"liquid\"] .luc-pan-bar .luc-btns span,\nhtml body[data-luc-glass=\"liquid\"] .luc-bar .luc-btns span {\n  background: rgba(255,255,255,.22) !important;\n  border-color: rgba(255,255,255,.5) !important;\n  color: rgba(255,255,255,.8) !important;\n}\n/* Let the wallpaper show through the bottom band as well, not just inside the three cards. */\nhtml body[data-luc-glass=\"liquid\"] :has(> [data-composer-dock]) {\n  background: transparent !important;\n}\n\n/* The conversation header: real liquid glass (the same SVG refraction as the dock) in both modes. */\nhtml body .an3WzG_header {\n  background: linear-gradient(160deg, rgba(255,255,255,.14), rgba(255,255,255,.03) 42%, rgba(190,230,255,.08) 100%) !important;\n  -webkit-backdrop-filter: url(#luc-liquid) blur(0.9px) saturate(165%) !important;\n  backdrop-filter: url(#luc-liquid) blur(0.9px) saturate(165%) !important;\n  border-bottom: 1px solid rgba(255,255,255,.62) !important;\n  box-shadow:\n    inset 0 1px 1px rgba(255,255,255,.9),\n    inset 0 -2px 8px rgba(120,160,220,.35),\n    inset 3px 0 8px rgba(255,255,255,.3),\n    inset -3px 0 8px rgba(143,220,240,.3),\n    0 18px 46px -22px rgba(10,20,40,.6),\n    0 0 32px -14px rgba(255,255,255,.85) !important;\n}\nhtml body .an3WzG_crumb,\nhtml body .an3WzG_crumbCurrent,\nhtml body .an3WzG_crumbSep,\nhtml body .an3WzG_tab,\nhtml body .an3WzG_tabActive {\n  color: #3a1f33 !important;\n}\nhtml body .an3WzG_headerActions button,\nhtml body .an3WzG_headerUtilities button,\nhtml body .an3WzG_headerCorner button,\nhtml body .an3WzG_header svg {\n  color: #3a1f33 !important;\n  background: transparent !important;\n  border-color: transparent !important;\n  box-shadow: none !important;\n  backdrop-filter: none !important;\n  -webkit-backdrop-filter: none !important;\n}\nhtml body button.an3WzG_crumb:hover,\nhtml body .an3WzG_headerActions button:hover,\nhtml body .an3WzG_headerUtilities button:hover,\nhtml body .an3WzG_headerCorner button:hover {\n  background: rgba(255,255,255,.42) !important;\n}\nhtml body .an3WzG_headerActions .dscfja_label {\n  background: rgba(255,255,255,.86) !important;\n  color: #3a1f33 !important;\n  border: 1px solid rgba(255,255,255,.9) !important;\n  box-shadow: none !important;\n}\nhtml body .an3WzG_headerActions .dscfja_label svg,\nhtml body .an3WzG_headerActions .dscfja_icon {\n  color: #3a1f33 !important;\n}\nhtml body .an3WzG_tabActive::after {\n  background: #3a1f33 !important;\n}\n";
    /* LUCIA_SKIN_END */

    /*
     * Inline artwork: the Client module has no asset loader, so the crops travel as data URIs.
     * `FACES` is the dock card's clickable portrait: the head crop of each backdrop, one image per click,
     * index remembered per origin under `FACE_KEY` so the chosen face survives a restart.
     */
    const FACES = [
      'data:image/webp;base64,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',
      'data:image/webp;base64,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',
      'data:image/webp;base64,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',
    ];    const skin = 'lucia';
    function facesFor() { return FACE_LIST.map(function (f) { return f.src; }); }
    /* User library: extra wallpapers and avatars come from the host library route. */
    const LIB_HIDDEN_KEY = 'lucia-theme.hidden.v1';
    function libHidden() {
      try {
        const j = JSON.parse(window.localStorage.getItem(LIB_HIDDEN_KEY) || '{}');
        return { bg: Array.isArray(j.bg) ? j.bg : [], face: Array.isArray(j.face) ? j.face : [] };
      } catch (error) { return { bg: [], face: [] }; }
    }
    function libHiddenSave(hidden) {
      try { window.localStorage.setItem(LIB_HIDDEN_KEY, JSON.stringify(hidden)); } catch (error) {}
    }
    function fetchLibrarySync() {
      try {
        const xhr = new XMLHttpRequest();
        xhr.open('GET', '/lucia-theme/library', false);
        xhr.send(null);
        if (xhr.status >= 200 && xhr.status < 300) {
          const data = JSON.parse(xhr.responseText);
          return { bg: Array.isArray(data.bg) ? data.bg : [], face: Array.isArray(data.face) ? data.face : [] };
        }
      } catch (error) {}
      return { bg: [], face: [] };
    }
    const LIBRARY = fetchLibrarySync();
    const LIBRARY_HIDDEN = libHidden();
    const BUILTIN_FACE_LABELS = ['雪绒 · 原画', '晨光 · 元气', '星愿 · 比心'];
    let FACE_LIST = [];
    FACES.forEach(function (src, index) {
      const id = 'face' + index;
      if (LIBRARY_HIDDEN.face.indexOf(id) === -1) FACE_LIST.push({ id: id, label: BUILTIN_FACE_LABELS[index] || '内置头像', src: src, builtin: true });
    });
    (LIBRARY.face || []).forEach(function (entry) { FACE_LIST.push({ id: entry.id, label: entry.label || '自定义头像', src: entry.url, builtin: false }); });
    function headFor() { return HEAD; }
    function wordFor() { return WORDMARK; }
    const FACE_KEY = 'lucia-theme.face.v1';
    /* The pre-1.2 key, when the package was still named `dsh-lucia-legacy-theme`. */
    const LEGACY_FACE_KEY = 'lucia-legacy-theme.face.v1';
    /** New key first, then the legacy one, so a chosen face survives the rename. */
    function storedFace() {
      try {
        const now = window.localStorage.getItem(FACE_KEY);
        if (now !== null) return now;
        return window.localStorage.getItem(LEGACY_FACE_KEY);
      } catch (error) {
        return null;
      }
    }
    function loadFaceIndex() {
      try {
        const index = Number(storedFace());
        return Number.isInteger(index) && index >= 0 && index < FACE_LIST.length ? index : presetFace();
      } catch (error) {
        return presetFace();
      }
    }
    const MARK = 'data:image/webp;base64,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';
    const BRAND = 'data:image/webp;base64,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';
    const HEAD = 'data:image/webp;base64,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';
    /* The sidebar wordmark that replaces the shipped "deepseek GRAY RAVEN" text. */
    const WORDMARK = 'data:image/webp;base64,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';
    /* Pixel floppy disc that stands in for the "new session" plus icon. */
    const FLOPPY = 'data:image/png;base64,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';
    const SOURCE = 'dsh-lucia-theme';

    /* Backdrop: served by this package's Host half, mounted here so no boot-time injection is needed. */
    const BACKDROP_SRC = '/lucia-theme/bg-1.mp4';
    /* Scene index → clip. Index 1 reuses the original route so old links keep working. */
    const SCENE_SRC = [
      '/lucia-theme/bg-1.mp4',
      '/lucia-theme/bg-2.mp4',
    ];
    const SCENE_LABELS = ['露西亚 · 花嫁 1', '露西亚 · 花嫁 2'];
    /*
     * Per-clip framing. `object-position` Y picks which vertical slice of the clip fills the window:
     * 0% = the clip's top, 100% = its bottom. Raising it shows a lower slice, which moves a subject
     * that sits low in the frame up on screen.
     */
    /* 1-based scene index, so entry 0 is a spacer; keep one slot per clip plus the spacer. */
    const SCENE_POSITION = ['50% 43%', '46% 50%', '50% 50%'];
    let SCENE_LIST = [];
    SCENE_SRC.forEach(function (src, index) {
      const id = 'bg' + (index + 1);
      if (LIBRARY_HIDDEN.bg.indexOf(id) === -1) {
        SCENE_LIST.push({ id: id, label: SCENE_LABELS[index], src: src, position: SCENE_POSITION[index + 1] || '50% 50%', builtin: true });
      }
    });
    (LIBRARY.bg || []).forEach(function (entry) {
      SCENE_LIST.push({ id: entry.id, label: entry.label || '自定义壁纸', src: entry.url, position: '50% 50%', builtin: false });
    });
    function sceneSrc(index) {
      const clamped = Math.max(1, Math.min(SCENE_LIST.length || 1, Number(index) || 1));
      const entry = SCENE_LIST[clamped - 1];
      return (entry && entry.src) || BACKDROP_SRC;
    }

    /*
     * Fallback title screen: only used when the host's progress-bar prelude
     * (EARLY_BOOT_SCRIPT in index.js) is absent. 花嫁2 only via boot.mp4.
     * 6.4 秒后自动结束；点击画面或按任意键仍可提前跳过。
     */
    const BOOT_SRC = '/lucia-theme/boot.mp4';
    const SPLASH_SOURCES = [BOOT_SRC];
    const SPLASH_TOTAL_MS = 6400;
    const SPLASH_CSS = [
      '#luc-splash{position:fixed;inset:0;z-index:2147483600;overflow:hidden;background:#F2E8F8;cursor:pointer;opacity:1;transition:opacity .5s ease}',
      '#luc-splash.is-done{opacity:0;pointer-events:none}',
      '#luc-splash .luc-splash-media{position:absolute;inset:-2%;width:104%;height:104%;object-fit:cover;object-position:62% 40%;display:block;background:#F2E8F8;',
      '  filter:contrast(1.05) saturate(1.04);animation:luc-splash-drift 10s cubic-bezier(.2,.4,.3,1) both;',
      '  transition:opacity 1.1s cubic-bezier(.4,0,.2,1),transform 1.4s ease}',
      '#luc-splash .luc-splash-media{opacity:0}',
      '#luc-splash .luc-splash-media.is-live{opacity:1}',
      '@keyframes luc-splash-drift{from{transform:scale(1.015)}to{transform:scale(1.07)}}',
      '#luc-splash .luc-splash-veil{position:absolute;inset:0;pointer-events:none;transition:opacity 1.1s ease;background:',
      '  linear-gradient(90deg,rgba(40,20,52,.5) 0%,rgba(40,20,52,.16) 36%,rgba(40,20,52,0) 62%),',
      '  radial-gradient(120% 100% at 50% 104%,rgba(40,20,52,.42),rgba(40,20,52,0) 58%)}',
      '#luc-splash .luc-splash-flash{position:absolute;inset:0;pointer-events:none;opacity:0;mix-blend-mode:screen;',
      '  background:radial-gradient(68% 58% at 64% 42%,rgba(255,255,255,.92),rgba(226,212,244,.3) 46%,rgba(180,156,222,0) 76%);',
      '  animation:luc-splash-flash 1.2s cubic-bezier(.1,.6,.2,1) 1.3s both}',
      '@keyframes luc-splash-flash{0%{opacity:0}16%{opacity:.85}100%{opacity:0}}',
      '#luc-splash .luc-splash-bloom{position:absolute;inset:0;pointer-events:none;opacity:0;',
      '  background:radial-gradient(60% 52% at 56% 46%,rgba(255,255,255,.92),rgba(228,208,246,.48) 44%,rgba(242,232,248,0) 78%)}',
      '#luc-splash .luc-splash-petals{position:absolute;inset:0;pointer-events:none;overflow:hidden}',
      '#luc-splash .luc-splash-petals i{position:absolute;left:var(--x);bottom:-8%;width:var(--w);height:var(--h);opacity:0;',
      '  border-radius:60% 40% 55% 45%/55% 45% 60% 40%;background:linear-gradient(160deg,#ffffff,#f6dcee);',
      '  box-shadow:0 0 10px rgba(255,255,255,.45)}',
      '#luc-splash .luc-splash-copy{position:absolute;left:clamp(34px,7vw,132px);bottom:clamp(56px,14vh,148px);color:#fff;',
      '  font-family:"Source Han Serif SC","Noto Serif SC","Songti SC","STSong","SimSun",serif;text-shadow:0 2px 18px rgba(60,30,70,.55);',
      '  transition:opacity .55s ease,transform .55s ease}',
      '#luc-splash .luc-splash-copy .k{display:block;font-family:"JetBrains Mono","Cascadia Code",monospace;font-size:11px;letter-spacing:.36em;',
      '  color:rgba(255,255,255,.82);opacity:0;animation:luc-splash-fade .8s ease .95s both}',
      '#luc-splash .luc-splash-copy .k::after{content:"";display:block;width:56px;height:1px;margin-top:10px;background:linear-gradient(90deg,rgba(255,255,255,.85),rgba(255,255,255,0))}',
      '#luc-splash .luc-splash-copy b{display:flex;gap:.06em;margin:16px 0 10px;font-size:clamp(44px,5.4vw,74px);font-weight:600;letter-spacing:.14em;line-height:1.05}',
      '#luc-splash .luc-splash-copy b span{display:inline-block;opacity:0;transform:translateY(26px);filter:blur(6px);animation:luc-splash-char .9s cubic-bezier(.16,1,.3,1) both}',
      '#luc-splash .luc-splash-copy b span:nth-child(1){animation-delay:1.12s}',
      '#luc-splash .luc-splash-copy b span:nth-child(2){animation-delay:1.26s}',
      '@keyframes luc-splash-char{to{opacity:1;transform:none;filter:none}}',
      '#luc-splash .luc-splash-copy i{display:block;font-style:normal;font-family:"MiSans","Microsoft YaHei",sans-serif;font-size:12.5px;letter-spacing:.34em;color:rgba(255,255,255,.78);opacity:0;animation:luc-splash-fade .8s ease 1.7s both}',
      '#luc-splash .luc-splash-copy em{display:block;margin-top:14px;font-style:normal;font-size:13px;letter-spacing:.1em;color:rgba(255,240,250,.8);opacity:0;animation:luc-splash-fade .9s ease 2.05s both}',
      '@keyframes luc-splash-fade{to{opacity:1}}',
      '#luc-splash[data-outro="true"] .luc-splash-copy{opacity:0;transform:translateY(34px)}',
      '#luc-splash[data-outro="true"]{background:transparent}',
      '#luc-splash[data-outro="true"] .luc-splash-media{opacity:0 !important;transform:scale(1.08)}',
      '#luc-splash[data-outro="true"] .luc-splash-veil{opacity:0}',
      '#luc-splash[data-outro="true"] .luc-splash-bloom{animation:luc-splash-bloom 1.15s ease both}',
      '@keyframes luc-splash-bloom{0%{opacity:0;transform:scale(.99)}28%{opacity:.85}100%{opacity:0;transform:scale(1.06)}}',
      '#luc-splash[data-outro="true"] .luc-splash-petals i{animation:luc-splash-petal var(--t) cubic-bezier(.3,.6,.4,1) both;animation-delay:var(--d)}',
      '@keyframes luc-splash-petal{0%{opacity:0;transform:translate3d(0,0,0) rotate(0)}10%{opacity:.9}100%{opacity:0;transform:translate3d(var(--dx),-118vh,0) rotate(var(--rot))}}',
      '#luc-splash .luc-splash-copy b span:nth-child(3){animation-delay:1.40s}',
      /* header controls: blend the preset chip into the wallpaper instead of a white pill */
      'html body .an3WzG_headerActions button,html body .an3WzG_headerActions [role="button"],html body .an3WzG_headerUtilities button{background:transparent !important;border:0 !important;box-shadow:none !important;backdrop-filter:none !important;pointer-events:auto !important;cursor:pointer !important}',
      'html body .luc-dial{background:linear-gradient(135deg,#ffd9ec 0%,#e3d0ff 52%,#c8f3ff 100%) !important;border:1px solid rgba(255,255,255,.8) !important;border-radius:6px !important;box-shadow:0 0 12px -4px rgba(234,161,184,.8),inset 0 1px 0 rgba(255,255,255,.8) !important;color:#3a1f33 !important;text-shadow:0 1px 0 rgba(255,255,255,.6) !important;margin:2px 0 0 !important}',
      'html body .luc-dial:hover{background:linear-gradient(135deg,#ffe4f1 0%,#ecdcff 52%,#d4f6ff 100%) !important}',
    ].join('\n');
    let splashShown = false;
    const BACKDROP_CSS = [
      '#luc-backdrop{position:fixed;inset:0;z-index:-1;overflow:hidden;pointer-events:none;',
      '  background:radial-gradient(120% 100% at 50% 10%,#101a2c,#05080f 72%)}',
      '#luc-backdrop video{width:100%;height:100%;object-fit:cover;display:block;',
      '  filter:saturate(1.04) contrast(1.02);transition:opacity .18s linear}',
      '#luc-backdrop .luc-veil{position:absolute;inset:0;pointer-events:none;',
      '  background:rgba(4,7,13,0);transition:background .18s linear}',
      /* ---- Lucia restyle: the three dock tiles go holographic white-pink ---- */
      '.luc-pan,.luc-win{',
      '  border:2px solid transparent !important;border-radius:12px !important;',
      '  background:linear-gradient(165deg,rgba(253,240,246,.98),rgba(240,246,255,.97) 55%,rgba(245,240,255,.98)) padding-box,',
      '    linear-gradient(140deg,#f2a9ce,#c9a6f0 45%,#8fdcf0) border-box !important;',
      '  box-shadow:0 0 0 1px rgba(255,255,255,.55) inset,0 10px 26px -16px rgba(242,169,206,.95),0 2px 10px -6px rgba(120,180,240,.55) !important;',
      '  overflow:hidden !important}',
      '.luc-pan::after,.luc-win::after{',
      '  content:"";position:absolute;inset:0;pointer-events:none;border-radius:12px;',
      '  background-image:radial-gradient(circle at 18% 22%,rgba(255,255,255,.9) 0 1px,transparent 1.5px),',
      '    radial-gradient(circle at 72% 14%,rgba(242,169,206,.55) 0 1px,transparent 1.6px),',
      '    radial-gradient(circle at 86% 68%,rgba(143,220,240,.5) 0 1px,transparent 1.5px),',
      '    radial-gradient(circle at 32% 78%,rgba(201,166,240,.45) 0 1px,transparent 1.5px);',
      '  background-size:140px 120px,190px 160px,170px 150px,210px 180px;opacity:.75}',
      '.luc-pan-bar,.luc-bar{',
      '  background:linear-gradient(90deg,#f6b6d4,#c9a6f0 52%,#8fdcf0) !important;',
      '  border-bottom:1px solid rgba(255,255,255,.65) !important;',
      '  box-shadow:inset 0 1px 0 rgba(255,255,255,.85),inset 0 -1px 0 rgba(120,90,150,.18) !important;',
      '  color:#3a1f33 !important;text-shadow:0 1px 0 rgba(255,255,255,.55)}',
      '.luc-pan-bar .luc-btns span,.luc-bar .luc-btns span{color:#3a1f33 !important;border-color:rgba(58,31,51,.25) !important;',
      '  background:rgba(255,255,255,.42) !important}',
      '.luc-mon-fill{background:linear-gradient(90deg,#f2a9ce,#c9a6f0 60%,#8fdcf0) !important;',
      '  box-shadow:0 0 6px rgba(242,169,206,.7)}',
      '.luc-mon-lbl{color:#5c4358 !important;letter-spacing:.04em}',
      '.luc-cal-head,.luc-cal-day{color:#3a1f33 !important}',
      /* ---- Lucia chat bubbles: keep the pixel window, repaint it in starlight ---- */
      '[data-message-bubble]{',
      '  filter:drop-shadow(0 2px 8px rgba(242,169,206,.38)) drop-shadow(0 0 1px rgba(143,220,240,.4))}',
      '[data-message-bubble]::before{',
      '  background:linear-gradient(140deg,#f2a9ce,#c9a6f0 50%,#8fdcf0)!important}',
      '[data-message-bubble]::after{',
      '  background:linear-gradient(165deg,rgba(253,240,246,.99),rgba(242,247,255,.98) 60%,rgba(248,243,255,.99))!important}',
      'body[data-ds-dark-theme] [data-message-bubble]::after{',
      '  background:linear-gradient(165deg,rgba(58,31,51,.94),rgba(34,30,48,.93) 55%,rgba(26,36,54,.94))!important}',
      '[data-message-bubble]::before{',
      '  background:linear-gradient(140deg,#f6b6d4,#c9a6f0 50%,#9fe3f4)!important}',
      '[data-message-bubble]{border-radius:0!important}',
      /* ---- Lucia: the conversation header goes starlight instead of XP blue ---- */
      '.an3WzG_header{',
      '  background:linear-gradient(90deg,#f6b6d4,#c9a6f0 52%,#8fdcf0) !important;',
      '  border-bottom:1px solid rgba(255,255,255,.7) !important;',
      '  box-shadow:inset 0 1px 0 rgba(255,255,255,.85),inset 0 -1px 0 rgba(120,90,150,.22) !important}',
      '.an3WzG_crumb,',
      '.an3WzG_crumbCurrent,',
      '.an3WzG_crumbSep,',
      '.an3WzG_headerActions button,',
      '.an3WzG_headerUtilities button,',
      '.an3WzG_headerCorner button,',
      '.an3WzG_tab,',
      '.an3WzG_tabActive{color:#3a1f33 !important}',
      'button.an3WzG_crumb:hover,',
      '.an3WzG_headerActions button:hover,',
      '.an3WzG_headerUtilities button:hover,',
      '.an3WzG_headerCorner button:hover{background:rgba(255,255,255,.42) !important}',
      /* ---- Lucia: empty-state headline, no mascot ---- */
      '.WOwLGG_fishHitbox{display:none !important}',
      /*
       * Hero line: the host text span is zero-sized and repainted through `::after`, which is the
       * approach that reliably survives React re-renders. Clean bold sans, pure white, soft halo,
       * plus a rare whole-line chromatic split (per-glyph targeting needs real nodes and proved
       * fragile against the host's re-renders).
       */
      '.WOwLGG_titleGroup > span:first-child{font-size:0 !important;color:transparent !important}',
      /* The shipped headline may wrap its text in a child that sets its own size — hide those too. */
      '.WOwLGG_titleGroup > span:first-child > *{display:none !important}',
      '.WOwLGG_titleGroup > span:first-child::after{',
      '  content:"我会记得你，直到红莲熄灭的那一天";',
      '  font-family:"Microsoft YaHei UI","Microsoft YaHei","Source Han Sans SC",sans-serif;',
      '  font-weight:700;font-size:24px;line-height:36px;letter-spacing:.01em;color:#ffffff;',
      '  text-shadow:0 0 10px rgba(255,182,193,.5);',
      '  animation:luc-hero-glitch 7s steps(1,end) infinite}',
      '@keyframes luc-hero-glitch{0%,94%,100%{text-shadow:0 0 10px rgba(255,182,193,.5)}',
      '  95%{text-shadow:0 0 10px rgba(255,182,193,.5),2px 0 0 rgba(255,72,110,.85),-2px 0 0 rgba(60,200,255,.85)}',
      '  96%{text-shadow:0 0 10px rgba(255,182,193,.5),-1.6px 0 0 rgba(255,72,110,.8),1.6px 0 0 rgba(60,200,255,.8)}}',
      /* ---- Lucia: soften the fake window buttons (no XP bevel) ---- */
      '.luc-win .luc-btns span,.luc-pan .luc-btns span{',
      '  border:1px solid rgba(58,31,51,.18) !important;border-radius:5px !important;',
      '  background:rgba(255,255,255,.46) !important;color:#3a1f33 !important;',
      '  box-shadow:inset 0 1px 0 rgba(255,255,255,.85) !important;',
      '  font-size:10px !important;line-height:1 !important;',
      '  transition:background .16s ease,box-shadow .16s ease}',
      '.luc-win .luc-btns span.luc-x,.luc-pan .luc-btns span.luc-x{',
      '  background:rgba(255,255,255,.58) !important;color:#a83b5e !important}',
      '.luc-win .luc-btns span:hover,.luc-pan .luc-btns span:hover{',
      '  background:rgba(255,255,255,.88) !important;',
      '  box-shadow:0 0 9px rgba(242,169,206,.55),inset 0 1px 0 rgba(255,255,255,.9) !important}',
      /* ---- Lucia: settings dialog goes dark-glass instead of XP beige ---- */
      '.luc-panel-skin{',
      '  background:linear-gradient(165deg,#241b2e 0%,#1a1626 55%,#151a2b 100%) !important;',
      '  border:1px solid rgba(242,169,206,.28) !important;border-radius:14px !important;',
      '  box-shadow:0 24px 70px -26px rgba(0,0,0,.9),0 0 0 1px rgba(255,255,255,.05) inset !important;',
      '  overflow:hidden !important;',
      '  --dsw-alias-label-primary:#f4ecf7;--dsw-alias-label-secondary:#c9b9d6;',
      '  --dsw-radius-sm:8px;--dsw-radius-md:10px;--dsw-radius-lg:14px}',
      '.luc-panel-skin [class*="_header"],.luc-panel-skin [class*="_titleBar"],',
      '.luc-panel-skin [class*="_titlebar"],.luc-panel-skin [class*="_title"]{',
      '  background:linear-gradient(90deg,#f6b6d4,#c9a6f0 52%,#8fdcf0) !important;',
      '  color:#3a1f33 !important;border-bottom:1px solid rgba(255,255,255,.6) !important;',
      '  box-shadow:inset 0 1px 0 rgba(255,255,255,.8) !important}',
      '.luc-panel-skin [class*="_nav"]{background:rgba(255,255,255,.03) !important;',
      '  border-right:1px solid rgba(255,255,255,.06) !important}',
      '.luc-panel-skin [class*="_item"],.luc-panel-skin [class*="_navItem"]{',
      '  border-radius:8px !important;color:#d9cbe4 !important}',
      '.luc-panel-skin [class*="_item"][class*="active"],',
      '.luc-panel-skin [class*="_item"][class*="selected"],',
      '.luc-panel-skin [class*="_item"][class*="current"]{',
      '  background:linear-gradient(90deg,rgba(242,169,206,.30),rgba(201,166,240,.18)) !important;',
      '  color:#fff !important;box-shadow:0 0 12px -4px rgba(242,169,206,.7)}',
      '.luc-panel-skin input:not([type="range"]):not([type="checkbox"]):not([type="radio"]),',
      '.luc-panel-skin textarea{',
      '  background:rgba(255,255,255,.06) !important;color:#f4ecf7 !important;',
      '  border:1px solid rgba(242,169,206,.32) !important;border-radius:8px !important}',
      '.luc-panel-skin input::placeholder,.luc-panel-skin textarea::placeholder{',
      '  color:rgba(244,236,247,.45) !important}',
      '.luc-panel-skin [class*="_switch_"] [class*="_thumb_"]{background:#f2a9ce !important}',
      '.luc-panel-skin [class*="_btn"],.luc-panel-skin button[class*="_primary"]{',
      '  border-radius:8px !important}',
      /* ---- Lucia: exact selectors for the settings dialog ---- */
      '.luc-panel-skin .AnXs9G_header{',
      '  background:linear-gradient(90deg,#f6b6d4,#c9a6f0 52%,#8fdcf0) !important;',
      '  color:#3a1f33 !important;border-bottom:1px solid rgba(255,255,255,.65) !important;',
      '  box-shadow:inset 0 1px 0 rgba(255,255,255,.85) !important}',
      '.luc-panel-skin .AnXs9G_close{color:#3a1f33 !important;opacity:.85}',
      '.luc-panel-skin .AnXs9G_close:hover{background:rgba(255,255,255,.4) !important}',
      '.luc-panel-skin .AnXs9G_navList{',
      '  background:rgba(255,255,255,.03) !important;',
      '  border-right:1px solid rgba(255,255,255,.07) !important}',
      '.luc-panel-skin .AnXs9G_navCell{',
      '  border-radius:8px !important;color:#d9cbe4 !important;',
      '  margin:2px 6px !important;transition:background .16s ease,color .16s ease}',
      '.luc-panel-skin .AnXs9G_navCell:hover{background:rgba(242,169,206,.16) !important;color:#fff !important}',
      '.luc-panel-skin .AnXs9G_navCell.AnXs9G_active{',
      '  background:linear-gradient(90deg,rgba(242,169,206,.32),rgba(201,166,240,.20)) !important;',
      '  color:#fff !important;box-shadow:0 0 14px -6px rgba(242,169,206,.9)}',
      '.luc-panel-skin .AnXs9G_navIcon,.luc-panel-skin .AnXs9G_navTitle{color:inherit !important}',
      '.luc-panel-skin .AnXs9G_options{background:transparent !important;color:#f4ecf7 !important}',
      '@media (prefers-reduced-motion:reduce){#luc-backdrop video{visibility:hidden}}',
    ].join('');

    /*
     * One window frame around the whole application viewport.
     *
     * `#luc-frame` is our own fixed overlay, so it needs no host selectors and cannot be clipped
     * by any app container: the band is painted with inset rings inside that overlay, and
     * `pointer-events:none` keeps every control underneath clickable.
     *
     * Ring order is outer→inner: navy hairline, white highlight, lavender band, white inner line,
     * deep rim — the same stacking the reference window uses.
     */
    const FRAME_CSS = [
      '#luc-frame{position:fixed;inset:0;z-index:2147483000;pointer-events:none;',
      '  box-shadow:0 0 6px rgba(101,228,232,.75) !important}',
      /* Thicker title-bar band across the top edge, embossed like the reference chrome. */
      '#luc-frame .luc-frame-top{position:absolute;left:0;right:0;top:0;height:40px;',
      '  background:rgba(255,255,255,.10) !important;',
      '  border-bottom:1px solid rgba(255,255,255,.6) !important;',
      '  box-shadow:none !important}',
      /* Left icon square, like the window icon in the reference title bar. */
      '#luc-frame .luc-frame-avatar{position:absolute;left:9px;top:10px;width:20px;height:20px;',
      '  border:1px solid #3a1f33;border-radius:2px;background:#fff;overflow:hidden;',
      '  box-shadow:0 1px 0 rgba(255,255,255,.6)}',
      '#luc-frame .luc-frame-avatar img{width:100%;height:100%;object-fit:cover;display:block}',
      /*
       * Stand-in labels for the native application menu. The real bar is drawn by Chromium outside
       * the DOM (white text, invisible over the lavender band) but stays clickable underneath, so
       * these chips never take pointer events of their own: hover/press styling would require
       * capturing the pointer and would swallow the menu entry.
       */
      /*
       * The chips stand in for the real caption menubar, which the preload mounts in a shadow root
       * at `left: var(--dsh-windows-menu-start, 48px)` — 48px expanded, 84px once the sidebar is
       * collapsed (the host moves it right past the two 28px rail buttons). Follow that variable
       * instead of hard-coding 47px, so the chips track it in both states.
       */
      '#luc-frame .luc-menu-fake{position:absolute;left:calc(var(--dsh-windows-menu-start,48px) - 1px);',
      '  top:10px;display:flex;gap:6px}',
      '#luc-frame .luc-menu-fake b{display:flex;align-items:center;height:20px;padding:0 9px;',
      '  background:#fff;color:#141414;border:1px solid #3a1f33;border-radius:3px;',
      '  font:12px/1 "LuciaPixel","Zpix","SimSun",Tahoma,sans-serif;letter-spacing:0;',
      '  transform-origin:center;',
      '  transition:background .12s linear,box-shadow .12s linear,transform .1s ease-out;',
      /* 1px inner emboss: light on the top-left edge, shade on the bottom-right. */
      '  box-shadow:inset 1px 1px 0 #ffffff,inset -1px -1px 0 rgba(120,105,175,.62),',
      '    0 1px 2px rgba(0,0,0,.28)}',
      /* Hover is driven by script (the chips never take pointer events), see `trackChips`. */
      '#luc-frame .luc-menu-fake b.is-hot{background:#e8e2fa;transform:scale(.93);',
      '  box-shadow:inset 1px 1px 0 #ffffff,inset -1px -1px 0 rgba(96,82,155,.7),',
      '    0 1px 2px rgba(0,0,0,.3)}',
      /*
       * Backing for the NATIVE window controls (minimise / maximise / close — this window has three).
       * They are Chromium-drawn overlay buttons above the page, so they can be neither covered nor
       * styled; the only lever is what shows through them — a dark plate keeps the glyphs legible.
       * Width = 3 × 46px caption buttons at 100% scaling; adjust if the display scale differs.
       */
      '#luc-frame .luc-winctl-back{position:absolute;right:0;top:0;width:138px;height:40px;',
      '  background:rgba(255,255,255,.72) !important;backdrop-filter:none !important;',
      '  -webkit-backdrop-filter:none !important;',
      '  box-shadow:inset 0 1px 0 rgba(255,255,255,.16),inset 0 -1px 0 rgba(255,255,255,.1),',
      '    inset 1px 0 0 rgba(255,255,255,.22)}',
      /*
       * Dial key in the title bar, to the right of the status plate and left of the native window
       * controls. It lives in the frame because the composer's dock card is not mounted until a
       * conversation has its first message, so a brand-new chat had no way to connect at all.
       *
       * `app-region: no-drag` is the important line: the title-bar strip is a window drag region, and
       * a drag region swallows pointer events, so without it the key is visible but cannot be clicked.
       */
      '#luc-frame .luc-dial-key{position:absolute;top:9px;right:148px;height:22px;padding:0 9px;',
      '  display:flex;align-items:center;box-sizing:border-box;',
      '  font:12px/1 "LuciaPixel","Zpix","SimSun",Tahoma,sans-serif;letter-spacing:.02em;',
      '  color:#1b1b1b;cursor:pointer;pointer-events:auto;user-select:none;',
      '  -webkit-app-region:no-drag;app-region:no-drag;',
      '  background:linear-gradient(180deg,#fbfbf4,#e6e4d4);',
      '  border:1px solid #3a1f33;border-radius:3px;',
      '  box-shadow:inset 1px 1px 0 #ffffff,inset -1px -1px 0 rgba(120,105,175,.62),',
      '    0 1px 2px rgba(0,0,0,.28)}',
      '#luc-frame .luc-dial-key:hover{background:linear-gradient(180deg,#fff,#eeecdd)}',
      '#luc-frame .luc-dial-key:active{transform:translateY(1px);',
      '  box-shadow:inset 1px 1px 0 rgba(120,105,175,.7)}',
      '#luc-frame .luc-dial-key.is-on{color:#0f3d0c;',
      '  background:linear-gradient(180deg,#d9f7cf,#a8e79a);',
      '  border-color:#2f6b22}',
      '#luc-frame .luc-dial-key:focus-visible{outline:2px solid #2456d6;outline-offset:1px}',
      /*
       * Status plate in the middle of the title bar. It is the window's "state line": the text comes
       * from the plugin settings today, and `setStatus()` is the seam a later feature can drive with
       * per-action messages without touching this markup.
       */
      '#luc-frame .luc-status{position:absolute;left:50%;top:5px;transform:translateX(-50%);',
      '  width:min(52%,calc(100vw - 560px),980px);height:30px;display:flex;align-items:center;justify-content:center;',
      '  padding:0 22px;box-sizing:border-box;overflow:hidden;',
      '  background:rgba(255,255,255,.72) !important;backdrop-filter:none !important;',
      '  -webkit-backdrop-filter:none !important;',
      /* Full pill: radius = half of the 30px height. A larger radius is clamped by CSS anyway. */
      '  border-radius:15px;',
      /* No inner glow: only the 1px bevels and the drop shadow remain. */
      '  box-shadow:inset 0 1px 0 rgba(255,255,255,.18),inset 0 -1px 0 rgba(255,255,255,.09),',
      '    inset 1px 0 0 rgba(255,255,255,.14),',
      '    0 1px 2px rgba(0,0,0,.25)}',
      '#luc-frame .luc-status span{',
      '  font:15px/1.2 "Microsoft YaHei","MS YaHei","PingFang SC","SimHei",sans-serif;letter-spacing:0;',
      /* `min-width:0` lets the text shrink so the dial key can hold its seat without being overlapped. */
      '  flex:1 1 auto;min-width:0;text-align:center;',
      '  color:#3a1f33;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;',
      '  text-shadow:0 1px 0 rgba(255,255,255,.8)}',
      /* Blinking caret while a line is being typed out. */
      '#luc-frame .luc-status span.is-typing::after{content:"\\258c";margin-left:2px;',
      '  opacity:.85;animation:luc-caret 1s steps(1) infinite}',
      '@keyframes luc-caret{0%,49%{opacity:.85}50%,100%{opacity:0}}',
      /*
       * Segments that are not her voice: an intruder reaching into the 异象空间. `paintSegments`
       * wraps them in their own span, so these only ever recolour that run and leave the plate's
       * phase tint alone. Two layers of glow (tight + wide) read as a CRT bloom on the dark plate.
       */
      '#luc-frame .luc-status span.luc-tone-alien{color:#ff6b6b !important;',
      '  text-shadow:0 0 5px rgba(255,70,70,.95),0 0 14px rgba(255,0,0,.65),0 1px 0 rgba(0,0,0,.5)}',
      '#luc-frame .luc-status span.luc-tone-ghost{color:#6bffa8 !important;',
      '  text-shadow:0 0 5px rgba(90,255,160,.95),0 0 14px rgba(0,255,120,.6),0 1px 0 rgba(0,0,0,.5)}',
      /*
       * Deliberately no viewport inset: the app keeps its full size and the frame floats over its
       * edges. Any `#root` resizing (margin or padding) shifted the host's embedded account view
       * out of alignment, which killed the back button inside it.
       */
      /*
       * Sidebar: white paper with the same lavender frame.
       *
       * The text tokens are re-declared **inside** this subtree so every descendant resolving
       * `--dsw-alias-label-*` flips to a dark value on the white paper instead of inheriting the
       * dark-theme light colours. `[data-shell-leading]` is the shell's leading column seat;
       * `.wtg9ga_root` is the sidebar's own root class (build-hashed — re-check it after a DSH
       * upgrade, every other rule here is attribute-based and survives).
       */
      /*
       * Pixel face: served by this package when `assets/pixel.woff2` exists (Host route
       * `/lucia-theme/pixel.woff2`), otherwise the stack falls through to locally installed
       * pixel fonts and finally to SimSun, which still reads as an old bitmap UI on Windows.
       */
      '@font-face{font-family:"LuciaPixel";src:url("/lucia-theme/pixel-font");',
      '  font-display:swap}',
      '[data-shell-leading], .wtg9ga_root{',
      '  background:#fff !important;color:#3a4162;',
      '  font-family:"LuciaPixel","Zpix","Fusion Pixel 12px Monospaced","Fusion Pixel","Ark Pixel 12px","SimSun",Tahoma,monospace !important;',
      '  -webkit-font-smoothing:none;text-rendering:optimizeSpeed;',
      '  --dsw-specific-sidebar-fill:#ffffff;',
      '  --dsw-alias-label-primary:#3a4162;',
      '  --dsw-alias-label-secondary:#626a8c;',
      '  --dsw-alias-label-tertiary:#9096b4;',
      '  --dsw-alias-label-inverse:#ffffff;',
      '  --dsw-alias-bg-layer-1:#ffffff;',
      '  --dsw-alias-bg-layer-2:#fdf0f6;',
      '  --dsw-alias-border-l1:#ded8f2;',
      '  --dsw-alias-border-l2:#b9b0de;',
      '  --dsw-alias-interactive-bg-hover:rgba(120,100,190,.14);',
      '  --dsw-alias-interactive-bg-active:rgba(120,100,190,.22)}',
      /*
       * Workspace / session list (everything under the 工作区 heading) reads better in YaHei than
       * in the 12px pixel face; two classes of specificity keep it above the host's own rows.
       */
      '.wtg9ga_root .wtg9ga_regionArea, .wtg9ga_root .wtg9ga_regionArea *{',
      '  font-family:"Microsoft YaHei","MS YaHei","PingFang SC",Tahoma,sans-serif !important;',
      '  -webkit-font-smoothing:antialiased;text-rendering:auto !important}',
      '.wtg9ga_root{',
      '  border-radius:4px;',
      '  box-shadow:',
      '    inset 0 0 0 1px #3a1f33,',
      '    inset 2px 2px 0 rgba(255,255,255,.95),',
      '    inset -2px -2px 0 rgba(18,10,48,.85),',
      '    inset 0 0 0 3px rgba(255,255,255,.5),',
      '    inset 0 0 0 8px #b3a5e0,',
      '    inset 0 0 0 9px rgba(255,255,255,.8),',
      '    inset 0 0 0 10px #6f61b0}',
      /*
       * Inset box-shadows paint UNDER the element's children, so a white child (a rounded list
       * corner, a scroll container edge) that reaches the band wipes out part of the frame — that
       * was the stray white sliver near the sidebar footer. Re-paint the same rings on a positioned
       * overlay so the band always wins; `box-shadow:inherit` keeps the two definitions in sync.
       */
      '[data-shell-leading], .wtg9ga_root{position:relative}',
      '[data-shell-leading]::after, .wtg9ga_root::after{content:"";position:absolute;inset:0;',
      '  border-radius:inherit;box-shadow:inherit;pointer-events:none;z-index:1}',
      /* ---- conversation header: same title-bar language as the dock tiles ---- */
      /*
       * `an3WzG_*` is ui-chat's build-hashed prefix (re-check after a DSH upgrade, like `wtg9ga_*`).
       * Only colours/typography are overridden here — the grid, paddings and control wiring stay
       * the host's, and the window buttons the reference art has are deliberately not added.
       */
      '.an3WzG_header{background:rgba(255,255,255,.14) !important;',
      '  backdrop-filter:blur(2px) saturate(130%) !important;',
      '  -webkit-backdrop-filter:blur(2px) saturate(130%) !important;',
      '  border-bottom:1px solid rgba(255,255,255,.55) !important;',
      '  box-shadow:0 8px 22px -24px rgba(58,31,51,.3),inset 0 1px 0 rgba(255,255,255,.6) !important}',
      '[data-windows-titlebar] .mP3x-q_frame{background:transparent !important}',
      '[data-windows-titlebar] .mP3x-q_frame:before{background:transparent !important}',
      '#luc-frame .luc-frame-avatar{display:none !important}',
      'html body,html body[data-ds-dark-theme]{--dsw-alias-bg-base:rgba(0,0,0,0) !important}',
      '#root{background:transparent !important}',
      '#luc-frame .luc-dial-key{display:none !important}',
      '  letter-spacing:.06em;text-align:center;padding:14px 0 2px}',
      '  color:rgba(58,31,51,.62);text-align:center}',
      '.wtg9ga_root [class*="avatar"] img,.wtg9ga_root [class*="Avatar"] img,',
      '.wtg9ga_root [class*="avatar"] svg,.wtg9ga_root [class*="Avatar"] svg{',
      '  padding:2px !important;box-sizing:content-box;border-radius:50% !important;',
      '  background:linear-gradient(140deg,#9fe6ff,#c9a6f0 55%,#f2a9ce) !important;',
      '  filter:drop-shadow(0 0 5px rgba(143,220,240,.5)) drop-shadow(0 0 9px rgba(242,169,206,.4))}',
      '.luc-wall-btn{position:absolute;left:14px;bottom:96px;width:26px;height:26px;display:inline-flex;align-items:center;justify-content:center;',
      '  z-index:6;pointer-events:auto;cursor:pointer;border:1px solid rgba(255,255,255,.75);border-radius:6px;',
      '  background:rgba(255,255,255,.42);color:#4c3b5e;font:12px/1 "LuciaPixel","SimSun",monospace;',
      '  box-shadow:inset 0 1px 0 #fff,0 2px 6px -4px rgba(58,31,51,.5);transition:background .15s,transform .12s}',
      '.luc-wall-btn:hover{background:rgba(255,255,255,.78)}',
      '.luc-wall-btn:active{transform:scale(.94)}',
      '.an3WzG_crumb,.an3WzG_crumbCurrent,.an3WzG_crumbSep{color:#3a1f33 !important}',
      '.an3WzG_crumb{font-family:"LuciaPixel","Zpix","SimSun",monospace !important;',
      '  font-size:13px !important;letter-spacing:.04em}',
      'button.an3WzG_crumb:hover{background:rgba(255,255,255,.42) !important}',
      '.an3WzG_headerActions button,.an3WzG_headerUtilities button,.an3WzG_headerCorner button{',
      '  color:#3a1f33 !important}',
      '.an3WzG_headerActions button:hover,.an3WzG_headerUtilities button:hover,',
      '.an3WzG_headerCorner button:hover{background:rgba(255,255,255,.42) !important}',
      '.an3WzG_tab{color:rgba(58,31,51,.72) !important}',
      '.an3WzG_tabActive,.an3WzG_viewsMore{color:#3a1f33 !important}',
      '.an3WzG_tabActive:after{background:#3a1f33 !important}',
      /*
       * The mode chip in the title row ships as a transparent `dscfja_label` span with tertiary
       * text (ui-primitives class, own colour), so it vanished on the blue bar. Paint it as a
       * solid white pill with black text; the class prefix is hashed — re-check on upgrade.
       */
      '.an3WzG_headerActions .dscfja_label{color:#141414 !important;background:#ffffff !important;',
      '  border-radius:5px !important;padding:2px 7px !important;',
      '  box-shadow:0 1px 0 rgba(0,0,0,.28),inset 0 -1px 0 rgba(0,0,0,.14) !important}',
      '.an3WzG_headerActions .dscfja_label svg,.an3WzG_headerActions .dscfja_icon{',
      '  color:#141414 !important;fill:currentColor !important}',
      /*
       * Right-hand icon cluster. The host ships a coloured raster (explorer) and two line icons
       * (more / right panel); they are swapped for the pixel set the theme already carries.
       */
      '.an3WzG_headerUtilities .mOxcpG_appIcon{content:url("data:image/png;base64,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") !important;',
      '  width:18px !important;height:18px !important}',
      '.an3WzG_headerUtilities .K0RNnq_moreButton,',
      '.an3WzG_headerCorner .RwosdG_button{display:inline-flex !important;align-items:center;',
      '  justify-content:center}',
      '.an3WzG_headerUtilities .K0RNnq_moreButton > svg,',
      '.an3WzG_headerCorner .RwosdG_button > svg{display:none !important}',
      '.an3WzG_headerUtilities .K0RNnq_moreButton::before{content:"";display:block;',
      '  width:18px;height:18px;background:url("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAFH0lEQVR4nL1WTUhrRxQ+c2+8SWMUsWpiUFHRJyjFWn/fk6K4MWCFRhEXIsWF2pVCrYiIuFEUF3bRpkp3KbSI2o3VBsFKwUo3BQmKz1gxLiRJ0Y3Giubemyln3r0hxrxo8moPDHPvzJw53/mbcwjEJqKMd6FgQlwTExMcz/MQ79BoNPf+H1OCRFnjKaWUEILI3wcAMwDQBC0hAcBr5ZuLZg1NJCCe52VCmKymlpaWH3p6ekxJSUmAazqdjs2yLAOllGmLFAgEIBgMgiAIcHR0BLm5uWzP4XDA/Pz8UHd397d2u/1WUQKVUYkL10pLKRUJIW29vb1fjI2NvczIyAC3243WYOdcLhfc3t5CWloaaLVa8Hq9jLGoqAgMBgPs7e0xgCUlJSBJEkVQVquVeL3eE4PB8Nn19fXvYS5Ba3xAIszePj4+vtTX1wdbW1u0vb39npvOz8/xYmYJ1BAtIYoipKSksDWfz8csYzQa2Z4gCPTk5ATW1tbI6OjoXWpq6sdXV1e7ihVkAPiIXby0tMQj8srKyp+cTmdweXn51uv1UtQiFp2entKbmxv2HQwGYx2VrFYrCvVRSjEWVPqQaags6gYHB/+QJCl4cHAgRbtUlmUGShRFurCwgBdSi8VCPR5PaD+SJxAIsKu2t7cxtvxarbYpDEA1NDQ0aDiOg/T09IH19XXqcrlE9bIHakgSG9PT00y4RqNhc2FhId3d3WXCo/EhYJy6urrw/C9h6WnmGhsbWQTX19fXVlVVUdWPkYRryIhBODMzE8oGzBD08/DwMFuLxqtSaWkpTv8oMY1W94T8odVqxUAgQDCNHrtIr9eH9hE8WlBNyVh0d3enClaJhH4wCdScfoxQaOR/LMAhaW80DyfKPeHQsxKXCJMSRPdAJwqci5cBTX15eflgDYPzWQEQQpiv8cUbGBgIWQKFFxYWwtzcHPvGgHwWAEhqAWpra2P/+I2g8vPzoaKigu3H6wounsOoMeY+5rPNZmNmr6mpAbvdzmpEInGgiZcBQeA70N/fD3V1dWAymcBsNiekPVLIAoRgSXj8EjXf0dcXFxcPMuIJ7weNCkCWZQEbCjTr2x4VXMeBz/XQ0BA0NzeDxWKBnZ2d0F4sQssBgBC5zqM2BQUFn9jtdnF/f18OKyAPihESFi3Ek5KSwubi4uJQNYwktYIeHh6K5eXlWBG/VjKFmY57o7xM3G73msvlcpaVlcHx8bGsRng4qTUCfY7n/H4/64w6OzvfWsDw/ed5nm5sbIDT6STZ2dnfPHBFR0cHdkSc0Wj8cXFxkfr9/rvNzU00QTBaOUY6OzujMzMzePE9TaOQ7PP5pOrqaizfP+t0uleK4veCjWAbDgCZubm5v7a2tlKTyURXV1cRAAKRwuaojYr6qZxh4/LyUhwZGWEuAgB7Tk7Oe6q8kGC4Z2GWCQYAeAkA+QDwHTaYqvlra2thdnaWZmVlEcx7dZ05lOfp1NQUWVlZCQUyusjj8WDn+hfHcQ2K6XmlH4xKBC/E1FIu7gOAzwHACgBDAPAVdj9+v19U2y0lWAOTk5Oo5W8A8CkA4FOJHe33ZrP5hVLq8c150kNBFJQaBIERqw7sfgDgz4qKCuwDWbOHprbZbCj878zMzFcIPpznXYlXkGuU/M0TBOFL1CwvL486HA5xcHAQhZ/odLoGhScpjA/n/6TBIMpcDAC9FotFCwAOJZVOBEF4EQb4fyGCWZOcnNyk1+vLlbW460pCgqPlcKKdFTL+C4MCvniBs9BGAAAAAElFTkSuQmCC") center/contain no-repeat}',
      '.an3WzG_headerCorner .RwosdG_button::before{content:"";display:block;',
      '  width:18px;height:18px;background:url("data:image/png;base64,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") center/contain no-repeat}',
      /*
       * Popover menus paint their row labels with a hard-coded white (`_itemLabel_*`), so on a
       * light surface they vanish. The host stylesheet is injected after ours, and its class rule
       * beats a bare `[role="menu"] *`, so this has to out-specify it: element + role + descendant.
       * `light-dark()` keeps the text readable whichever colour scheme the app is in.
       */
      '[role="menu"],[role="listbox"]{color:#121a2b !important;',
      '  color:light-dark(#121a2b,#e7f3ff) !important}',
      '[role="menu"] [role="menuitem"],[role="menu"] [role="menuitem"] *,',
      '[role="menu"] [role="option"],[role="menu"] [role="option"] *,',
      '[role="menu"] [role="menuitemradio"],[role="menu"] [role="menuitemcheckbox"],',
      '[role="menu"] [role="menuitemradio"] *,[role="menu"] [role="menuitemcheckbox"] *{',
      '  color:#121a2b !important;color:light-dark(#121a2b,#e7f3ff) !important}',
      '[role="menu"] svg, [role="listbox"] svg{fill:currentColor !important}',
      /*
       * User message bubbles as pixel windows.
       *
       * The hook is `[data-message-bubble]`, an attribute the host puts on the bubble itself
       * (primitives `UserMessageBubble`), so this survives rebuilds where the hashed class
       * `_bubble_1sgyj_1` would not.
       *
       * A `border` cannot follow a stepped silhouette (a clip-path would cut it), so the outline is
       * its own layer: `::before` paints the ink silhouette and `::after` paints the fill one,
       * inset by exactly 3px. Both share one coordinate space that is the bubble box grown by 3px
       * on three sides and 17px on the **right** (12px tail reach + 3px outline), so the two
       * polygons are the same shape offset by 3 — generated with
       * `.build-amice/gen_bubble_polys.py`, which also renders the preview.
       *
       * Silhouette: 2-step 6px chamfer on each corner, plus a stepped tail on the right pointing
       * down-right (user rows are right-aligned). FILL stays `--dsw-specific-bubble` (the theme owns
       * it per scheme); only the ink flips — near-black on light, off-white on dark
       * (`body[data-ds-dark-theme]` is where the theme presenter marks dark mode).
       */
      '[data-message-bubble]{position:relative;isolation:isolate;box-sizing:border-box !important;',
      '  border:0 !important;border-radius:0 !important;background:none !important;',
      '  padding:9px 13px !important;',
      '  font-family:"YouYuan","幼圆","Microsoft YaHei UI","Alibaba PuHuiTi 3.0 45 Light","Microsoft YaHei",sans-serif !important;',
      '  animation:luc-bub-in .5s cubic-bezier(.2,.7,.3,1) both, luc-bub-glitch 11s steps(1,end) infinite}',
      /* Send flash: the holo rim blooms cyan when the bubble lands. */
      '@keyframes luc-bub-in{0%{filter:drop-shadow(0 0 0 rgba(143,230,255,0))}',
      '  35%{filter:drop-shadow(0 0 11px rgba(143,230,255,.95))}100%{filter:none}}',
      /* Rare chromatic split — the fallen-angel "frequency slip", 0.1s every ~11s. */
      '@keyframes luc-bub-glitch{0%,95.6%,96.6%,100%{text-shadow:none}',
      '  96%{text-shadow:1px 0 rgba(255,77,126,.85),-1px 0 rgba(53,224,240,.85)}}',
      '[data-message-bubble]::before,[data-message-bubble]::after{content:"";position:absolute;',
      '  top:-3px;left:-3px;right:-23px;bottom:-3px;pointer-events:none}',
      '[data-message-bubble]::before{z-index:-2;',
      /* Holographic rim: a cyan→lavender→sakura edge that glows instead of an ink outline. */
      '  background:linear-gradient(140deg,#9fe6ff,#c9a6f0 55%,#f2a9ce);',
      '  filter:drop-shadow(0 0 7px rgba(143,220,240,.85)) drop-shadow(0 0 15px rgba(242,169,206,.42));',
      '  clip-path:polygon(0px 8px, 4px 8px, 4px 4px, 8px 4px, 8px 0px, calc(100% - 28px) 0px, calc(100% - 28px) 4px, calc(100% - 24px) 4px, calc(100% - 24px) 8px, calc(100% - 20px) 8px, calc(100% - 20px) calc(100% - 57px), calc(100% - 12px) calc(100% - 57px), calc(100% - 12px) calc(100% - 49px), calc(100% - 4px) calc(100% - 49px), calc(100% - 4px) calc(100% - 27px), calc(100% - 12px) calc(100% - 27px), calc(100% - 12px) calc(100% - 19px), calc(100% - 20px) calc(100% - 19px), calc(100% - 20px) calc(100% - 8px), calc(100% - 24px) calc(100% - 8px), calc(100% - 24px) calc(100% - 4px), calc(100% - 28px) calc(100% - 4px), calc(100% - 28px) 100%, 8px 100%, 8px calc(100% - 4px), 4px calc(100% - 4px), 4px calc(100% - 8px), 0px calc(100% - 8px))}',
      '[data-message-bubble]::after{content:"LUCIA";z-index:-1;display:flex;align-items:flex-end;',
      '  padding:0 0 5px 10px;font:7px/1 "LuciaPixel","SimSun",monospace;letter-spacing:.18em;',
      '  color:rgba(58,31,51,.26);',
      '  background:',
      /* corner brackets [ ] and the green "online" lamp, painted above the fill */
      '    linear-gradient(#8fe6ff,#8fe6ff) left 9px top 9px/12px 2px no-repeat,',
      '    linear-gradient(#8fe6ff,#8fe6ff) left 9px top 9px/2px 12px no-repeat,',
      '    linear-gradient(#8fe6ff,#8fe6ff) left 9px bottom 9px/12px 2px no-repeat,',
      '    linear-gradient(#8fe6ff,#8fe6ff) left 9px bottom 9px/2px 12px no-repeat,',
      '    linear-gradient(#8fe6ff,#8fe6ff) right 27px top 9px/12px 2px no-repeat,',
      '    linear-gradient(#8fe6ff,#8fe6ff) right 27px top 9px/2px 12px no-repeat,',
      '    radial-gradient(circle,rgba(126,232,170,.95) 0 2px,rgba(126,232,170,0) 2.4px) right 13px top 7px/8px 8px no-repeat,',
      /* a soft sakura bloom toward the tail reads as the ghost silhouette, then the fill */
      '    radial-gradient(90px 70px at 92% 78%,rgba(242,169,206,.42),rgba(242,169,206,0) 70%),',
      '    linear-gradient(165deg,rgba(255,252,254,.93),rgba(253,240,247,.89) 58%,rgba(247,243,255,.91));',
      '  clip-path:polygon(3px 11px, 7px 11px, 7px 7px, 11px 7px, 11px 3px, calc(100% - 31px) 3px, calc(100% - 31px) 7px, calc(100% - 27px) 7px, calc(100% - 27px) 11px, calc(100% - 23px) 11px, calc(100% - 23px) calc(100% - 54px), calc(100% - 15px) calc(100% - 54px), calc(100% - 15px) calc(100% - 46px), calc(100% - 7px) calc(100% - 46px), calc(100% - 7px) calc(100% - 30px), calc(100% - 15px) calc(100% - 30px), calc(100% - 15px) calc(100% - 22px), calc(100% - 23px) calc(100% - 22px), calc(100% - 23px) calc(100% - 11px), calc(100% - 27px) calc(100% - 11px), calc(100% - 27px) calc(100% - 7px), calc(100% - 31px) calc(100% - 7px), calc(100% - 31px) calc(100% - 3px), 11px calc(100% - 3px), 11px calc(100% - 7px), 7px calc(100% - 7px), 7px calc(100% - 11px), 3px calc(100% - 11px))}',
      'body[data-ds-dark-theme] [data-message-bubble]::before{',
      '  background:linear-gradient(140deg,#bfefff,#b9a6f0 55%,#f0b8d4);',
      '  filter:drop-shadow(0 0 8px rgba(143,220,240,.7)) drop-shadow(0 0 16px rgba(242,169,206,.35))}',
      'body[data-ds-dark-theme] [data-message-bubble]::after{color:rgba(231,243,255,.32);',
      '  background:',
      '    linear-gradient(#8fe6ff,#8fe6ff) left 9px top 9px/12px 2px no-repeat,',
      '    linear-gradient(#8fe6ff,#8fe6ff) left 9px top 9px/2px 12px no-repeat,',
      '    linear-gradient(#8fe6ff,#8fe6ff) left 9px bottom 9px/12px 2px no-repeat,',
      '    linear-gradient(#8fe6ff,#8fe6ff) left 9px bottom 9px/2px 12px no-repeat,',
      '    linear-gradient(#8fe6ff,#8fe6ff) right 27px top 9px/12px 2px no-repeat,',
      '    linear-gradient(#8fe6ff,#8fe6ff) right 27px top 9px/2px 12px no-repeat,',
      '    radial-gradient(circle,rgba(126,232,170,.95) 0 2px,rgba(126,232,170,0) 2.4px) right 13px top 7px/8px 8px no-repeat,',
      '    radial-gradient(90px 70px at 92% 78%,rgba(242,169,206,.34),rgba(242,169,206,0) 70%),',
      '    linear-gradient(165deg,rgba(58,31,51,.93),rgba(34,30,48,.9) 55%,rgba(26,36,54,.92))}',
      /*
       * Reasoning-effort picker as a segmented slider (方案 A: click to choose).
       *
       * `startEffortSlider()` puts `.luc-effort-slider` on a menu once its options are recognisably
       * the effort levels, so this never touches the model list or any other menu. The host's rows
       * become equal-width segments, the tick is hidden, and the selected segment floats on a track
       * using theme tokens so both colour schemes keep working.
       */
      '.luc-effort-slider, .luc-effort-slider > ._9r0rkG_groups{flex-direction:row !important;',
      '  display:flex !important;gap:2px;min-width:290px}',
      '.luc-effort-slider > ._9r0rkG_groups{overflow:visible !important;padding:2px;',
      '  border-radius:9px;background:var(--dsw-alias-interactive-bg-hover)}',
      '.luc-effort-slider ._9r0rkG_option{flex:1 1 0;min-width:0;min-height:28px;padding:0 10px;',
      '  justify-content:center;border-radius:7px;',
      '  transition:background .15s linear,box-shadow .15s linear,color .15s linear}',
      '.luc-effort-slider ._9r0rkG_optionCopy{flex:none;align-items:center}',
      '.luc-effort-slider ._9r0rkG_check{display:none}',
      '.luc-effort-slider ._9r0rkG_option:not(._9r0rkG_selected){color:var(--dsw-alias-label-secondary)}',
      '.luc-effort-slider ._9r0rkG_option._9r0rkG_selected{background:var(--dsw-alias-bg-layer-1);',
      '  box-shadow:0 1px 2px rgba(20,15,45,.22),inset 0 0 0 1px var(--dsw-alias-border-l2)}',
      /* Same thumb if the host marks the choice with ARIA instead of the class. */
      '.luc-effort-slider ._9r0rkG_option[aria-checked="true"]{background:var(--dsw-alias-bg-layer-1);',
      '  box-shadow:0 1px 2px rgba(20,15,45,.22),inset 0 0 0 1px var(--dsw-alias-border-l2)}',
      /*
       * Dragging (see `attachEffortDrag`): while the pointer is down the thumb tracks the segment
       * under the cursor instead of the committed choice, so the pill visually slides. The committed
       * thumb is muted for the duration to avoid two pills at once.
       */
      '.luc-effort-slider{cursor:grab}',
      '.luc-effort-slider.is-dragging{cursor:grabbing;user-select:none}',
      '.luc-effort-slider.is-dragging ._9r0rkG_option._9r0rkG_selected,',
      '.luc-effort-slider.is-dragging ._9r0rkG_option[aria-checked="true"]{background:0 0;',
      '  box-shadow:none;color:var(--dsw-alias-label-secondary)}',
      '.luc-effort-slider ._9r0rkG_option.luc-drag-target{background:var(--dsw-alias-bg-layer-1);',
      '  box-shadow:0 1px 3px rgba(20,15,45,.3),inset 0 0 0 1px var(--dsw-alias-border-l2)}',
      /* New-session call to action: keep the shipped shape, repaint it in the palette. */
      '.wtg9ga_newSession{',
      '  background:linear-gradient(180deg,#ab9cdc 0%,#e08fb8 52%,#7565b3 100%) !important;',
      '  color:#fff !important;border:1px solid #5b4d95 !important;border-radius:8px !important;',
      '  box-shadow:inset 0 1px 0 rgba(255,255,255,.55),0 1px 2px rgba(0,0,0,.25) !important}',
      '.wtg9ga_newSession:hover{',
      '  background:linear-gradient(180deg,#b6a8e4 0%,#9887d2 52%,#8070bd 100%) !important}',
      '.wtg9ga_newSession *{color:#fff !important}',
      /* Swap the shipped plus glyph for the pixel floppy; the label keeps its own layout. */
      '.wtg9ga_newSessionContent{--luc-icon:url("data:image/png;base64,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")}',
      '.wtg9ga_newSessionContent > svg{display:none !important}',
      '.wtg9ga_newSessionContent::before{content:"";flex:0 0 auto;width:16px;height:16px;',
      '  background:var(--luc-icon) center/contain no-repeat}',
      /* Sidebar wordmark: the pixel "lucia" art stands in for the shipped brand text. */
      '.luc-brand-row{display:flex;align-items:center;gap:7px;min-width:0}',
      '.luc-brand{display:block;height:26px;width:auto;max-width:100%;transform:translateY(2px)}',
      /* Brand mark: pixel-ghost wordmark "Lucia". */
      '.luc-brand-word-img{display:block;height:34px;width:auto;max-width:100%;',
      '  image-rendering:pixelated;filter:drop-shadow(0 0 6px rgba(242,169,206,.45))}',
      /* Sidebar wordmark, Lucia skin: the same pill treatment as the skin switch button. */
      '.luc-brand-word{display:inline-flex;align-items:center;height:22px;padding:0 9px;border-radius:11px;',
      '  font-family:"LuciaPixel","Zpix","Microsoft YaHei",monospace;font-size:12px;letter-spacing:.14em;',
      '  color:#f2a9ce;border:1px solid rgba(242,169,206,.55);',
      '  background:linear-gradient(180deg,rgba(30,22,34,.88),rgba(18,14,22,.88));',
      '  box-shadow:0 0 10px rgba(242,169,206,.26),inset 0 1px 0 rgba(255,255,255,.12);',
      '  text-shadow:0 0 6px rgba(242,169,206,.45);white-space:nowrap}',

      '.luc-harness{flex:0 0 auto;display:inline-flex;align-items:center;height:17px;padding:0 5px;',
      '  border-radius:5px;background:#3a1f33;color:#fff;transform:translateY(1px);',
      '  font-family:"LuciaPixel","Zpix","SimSun",monospace;font-size:10px;letter-spacing:.08em}',
      /* ---- Sidebar brand fallback: paint the Lucia art over whichever slot wins ---- */
      /* The single-slot brand cell is won by registration order, not priority, and the shipped
         `dsh-client-ui-brand-official` loads after us — so hide its children and paint our art. */
      /* No avatar in the brand row: the wordmark + pill carry the identity on their own. */
      '.wtg9ga_brandMark{display:none !important}',
      '.wtg9ga_brandName > *{display:none !important}',
      /* Composition: pixel wordmark + the slogan pill, one row (the banner attempt is reverted). */
      '.wtg9ga_brandName{display:flex;align-items:center;gap:6px;width:196px;height:26px}',
      /* Lucia wordmark, back on the plaque */
      /* 字标：英文 Lucia 斜体 + 主题渐变 */
      '.wtg9ga_brandName::after{content:"Lucia";order:1;flex:0 0 auto;display:inline-flex;align-items:center;',
      '  height:30px;font:italic 700 26px/1 "Palatino Linotype","Book Antiqua",Georgia,"Times New Roman",serif;letter-spacing:.035em;',
      '  background:linear-gradient(140deg,#9fe6ff 0%,#c9a6f0 55%,#f2a9ce 100%);',
      '  -webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent;',
      '  filter:drop-shadow(1px 0 0 rgba(143,220,240,.55)) drop-shadow(0 0 8px rgba(242,169,206,.7))}',
      /* ---- information hierarchy: section labels recede, the selected row gets a lit edge ---- */
      '.wtg9ga_panelTitle{opacity:.55 !important;letter-spacing:.06em}',
      '.wtg9ga_panelEntryActive{box-shadow:inset 3px 0 0 rgba(242,169,206,.95),',
      '  inset 0 0 0 1px rgba(255,255,255,.3) !important}',
      /* ---- sidebar floor decoration: system id + oversized watermark ---- */
      '.luc-side-deco{position:absolute;inset:0;pointer-events:none;z-index:0;overflow:hidden}',
      /* ---- the waveform heart: her energy core, redrawn as a line-and-pulse emblem ---- */
      '.luc-side-mark{position:absolute;left:12px;bottom:26px;font:700 46px/1 "LuciaPixel","SimSun",monospace;',
      '  letter-spacing:.06em;color:rgba(242,169,206,.055);text-shadow:0 0 18px rgba(242,169,206,.05)}',
      '.luc-side-sign{position:absolute;right:16px;bottom:112px;width:118px;height:58px;display:flex;align-items:flex-end;justify-content:flex-end;',
      '  font:italic 42px/1 "French Script MT","Palace Script MT","Segoe Script","STXingkai","华文行楷","KaiTi",cursive;',
      '  color:rgba(58,31,51,.72);transform:rotate(-3.5deg);transform-origin:right bottom;',
      '  opacity:.92;pointer-events:none;white-space:nowrap;text-shadow:0 1px 0 rgba(255,255,255,.85)}',
      '.luc-side-verse{position:absolute;left:16px;right:18px;bottom:86px;display:block;text-align:right;',
      '  font:12.5px/1.7 "STXingkai","华文行楷","Xingkai SC","KaiTi","SimSun",serif;color:rgba(58,31,51,.62);letter-spacing:.02em;',
      '  pointer-events:none;text-shadow:0 1px 0 rgba(255,255,255,.85)}',
      '.luc-side-sign{background:linear-gradient(100deg,#7a4a12 0%,#c8922c 18%,#ffe6a0 38%,#f6cf6a 52%,#c8922c 70%,#7a4a12 100%) !important;',
      '  -webkit-background-clip:text !important;background-clip:text !important;color:transparent !important;',
      '  -webkit-text-fill-color:transparent !important;text-shadow:none !important;',
      '  filter:drop-shadow(0 1px 1px rgba(90,55,8,.35)) drop-shadow(0 0 6px rgba(255,214,130,.4))}',
      '.luc-side-verse{background:linear-gradient(90deg,#8fe6ff 0%,#c9a6f0 52%,#f2a9ce 100%) !important;',
      '  -webkit-background-clip:text !important;background-clip:text !important;color:transparent !important;',
      '  -webkit-text-fill-color:transparent !important;text-shadow:none !important}',
      '.luc-side-attrib{display:inline;',
      '  font:12.5px/1.7 "STXingkai","华文行楷","Xingkai SC","KaiTi","SimSun",serif;letter-spacing:.08em;',
      '  background:linear-gradient(90deg,#8fe6ff 0%,#c9a6f0 52%,#f2a9ce 100%) !important;',
      '  -webkit-background-clip:text !important;background-clip:text !important;color:transparent !important;',
      '  -webkit-text-fill-color:transparent !important;text-shadow:none !important}',
      '.luc-side-id{position:absolute;left:12px;bottom:8px;display:inline-flex;align-items:center;gap:5px;',
      '  font:8px/1 "LuciaPixel","SimSun",monospace;letter-spacing:.16em;color:rgba(242,169,206,.5)}',
      'body:not([data-ds-dark-theme]) .luc-side-id{color:rgba(58,31,51,.42)}',
      '.luc-side-lamp{width:5px;height:5px;border-radius:50%;',
      '  background:radial-gradient(circle at 35% 30%,#c9ffe0,#43d98a 60%,#1f8f4d);',
      '  box-shadow:0 0 6px rgba(70,220,130,.9);animation:luc-breath 2.4s ease-in-out infinite}',
      '@keyframes luc-breath{0%,100%{opacity:.45;transform:scale(.85)}50%{opacity:1;transform:scale(1)}}',
      '.luc-side-id{bottom:9px !important}',
      /* Chromatic ribbon under the id line: a thin cyan waveform, breathing. */
      '.luc-side-deco::after{content:"";position:absolute;left:12px;right:16px;bottom:1px;height:5px;',
      '  transform-origin:bottom;',
      '  background:repeating-linear-gradient(90deg,rgba(90,200,225,.6) 0 2px,rgba(0,0,0,0) 2px 5px);',
      '  -webkit-mask-image:linear-gradient(90deg,rgba(0,0,0,0),rgba(0,0,0,1) 12%,rgba(0,0,0,1) 88%,rgba(0,0,0,0));',
      '  mask-image:linear-gradient(90deg,rgba(0,0,0,0),rgba(0,0,0,1) 12%,rgba(0,0,0,1) 88%,rgba(0,0,0,0));',
      '  animation:luc-wave 2.6s ease-in-out infinite alternate}',
      '@keyframes luc-wave{0%{transform:scaleY(.35);opacity:.5}100%{transform:scaleY(1);opacity:.95}}',
      /* Watermark reads as pale ink on the pastel sheet. */
      '.luc-side-mark{color:rgba(76,59,94,.1) !important;text-shadow:none !important}',
      /*
       * Wordmark in sakura: the pixel art is used as a mask, so the glyph itself is a pink
       * gradient rather than a recoloured bitmap — crisp at any size, no filter washout.
       */
      /* Workspace rows become frosted glass cards. */
      '.wtg9ga_panelEntry{background:rgba(255,255,255,.46) !important;',
      '  border:1px solid rgba(255,255,255,.68) !important;border-radius:8px !important;',
      '  backdrop-filter:blur(6px) !important;margin-bottom:3px}',
      /* New-session button: deep sakura gradient, white label — the visual anchor. */
      '.wtg9ga_newSession{background:linear-gradient(180deg,#ff9ec7 0%,#ef6fae 55%,#d94f96 100%) !important;',
      '  color:#fff !important;box-shadow:0 4px 12px -6px rgba(217,79,150,.9),',
      '    inset 0 1px 0 rgba(255,255,255,.55) !important}',
      '.wtg9ga_newSession *{color:#fff !important}',
      /* GRAY RAVEN candy tag: pale pink capsule, plum letters. */
      '.wtg9ga_brandName::before{content:"GRAY RAVEN";order:2;flex:0 0 auto;display:inline-flex;align-items:center;',
      '  height:17px;padding:0 7px;border-radius:999px;white-space:nowrap;',
      '  color:#7a2f5c;background:linear-gradient(90deg,rgba(255,214,232,.95),rgba(240,214,255,.95));',
      '  border:1px solid rgba(255,255,255,.9);',
      '  font:10px/1 "LuciaPixel","Zpix","SimSun",monospace;letter-spacing:.1em;',
      '  box-shadow:0 2px 8px -4px rgba(217,79,150,.8),inset 0 1px 0 rgba(255,255,255,.9)}',
      /* Kill switch: nothing heart-shaped may render, whatever an older build left in the page. */
      '.luc-heart,.luc-heart *,.luc-side-deco img{display:none !important}',
      '.wtg9ga_root{isolation:isolate}',
      '.wtg9ga_root > :last-child, [data-slot="sidebar"] > :last-child{',
      '  border-top:0 !important;box-shadow:none !important}',
      '.wtg9ga_root > :last-child *, [data-slot="sidebar"] > :last-child *{',
      '  border-top-color:transparent !important}',
      /* DSH 自带的列表底部渐隐用 host 的 sidebar-fill（浅色）铺出来，在粉色侧栏上就是那条白带 */
      '.wtg9ga_scrollFade{display:none !important}',
      '.luc-side-figure{display:block !important;position:absolute;left:0 !important;bottom:26px !important;z-index:-1;',
      '  transform:none !important;width:100% !important;height:auto;opacity:.96;border:0;background:none;',
      '  -webkit-mask-image:linear-gradient(180deg,transparent 0%,#000 14%,#000 82%,transparent 100%);',
      '  mask-image:linear-gradient(180deg,transparent 0%,#000 14%,#000 82%,transparent 100%);pointer-events:none}',
      /* ---- sidebar: bright hologram sheet (sky blue → sakura), no dark grid ---- */
      '.wtg9ga_root{background:',
      /* neon divider on the boundary with the main view */
      '    linear-gradient(90deg,rgba(143,230,255,0) calc(100% - 2px),rgba(180,242,255,.85) calc(100% - 2px),rgba(242,169,206,.6) 100%),',
      /* three soft white blooms — edelweiss light spots instead of a grid */
      '    radial-gradient(200px 150px at 22% 6%,rgba(255,255,255,.95),rgba(255,255,255,0) 70%),',
      '    radial-gradient(170px 130px at 82% 30%,rgba(255,255,255,.8),rgba(255,255,255,0) 72%),',
      '    radial-gradient(150px 120px at 40% 62%,rgba(255,255,255,.7),rgba(255,255,255,0) 70%),',
      /* morning light spilling up from the floor */
      '    radial-gradient(240px 140px at 50% 106%,rgba(242,169,206,.5),rgba(242,169,206,0) 72%),',
      '    linear-gradient(180deg,#e0f2fe 0%,#eef2ff 42%,#fce7f3 100%) !important;',
      '  box-shadow:inset -1px 0 0 rgba(255,255,255,.75),inset -20px 0 28px -26px rgba(120,90,150,.4) !important}',
      /* Contrast guard: the panel stays light, so the labels stay dark and legible. */
      '.wtg9ga_root{--dsw-alias-label-primary:#4c3b5e !important;',
      '  --dsw-alias-label-secondary:#6b567c !important;--dsw-alias-label-tertiary:#8a7798 !important}',
      'body[data-ds-dark-theme] .wtg9ga_root{--dsw-alias-label-primary:#4c3b5e !important;',
      '  --dsw-alias-label-secondary:#6b567c !important;--dsw-alias-label-tertiary:#8a7798 !important}',
      /*
       * The slow sweep: one soft sakura band travels down the panel every 10s, as if the
       * terminal were refreshing a hologram. Kept under 12% alpha so text never fights it.
       */
      '.wtg9ga_root::before{content:"";position:absolute;left:0;right:0;top:-40%;height:40%;',
      '  pointer-events:none;z-index:0;',
      '  background:linear-gradient(180deg,rgba(242,169,206,0) 0%,rgba(242,169,206,.10) 42%,',
      '    rgba(190,235,255,.12) 58%,rgba(242,169,206,0) 100%);',
      '  animation:luc-sweep 10s linear infinite}',
      '@keyframes luc-sweep{0%{transform:translateY(0)}100%{transform:translateY(350%)}}',
      /* New-session button: chamfered corners plus a blinking terminal caret. */
      '.wtg9ga_newSession{position:relative;',
      '  clip-path:polygon(7px 0,100% 0,100% calc(100% - 7px),calc(100% - 7px) 100%,0 100%,0 7px)}',
      '.wtg9ga_newSession::after{content:none !important;display:none !important;position:absolute;',
      '  pointer-events:none;font:11px/1 "LuciaPixel","SimSun",monospace;color:#ffe3f1;',
      '  text-shadow:0 0 6px rgba(242,169,206,.9);animation:luc-caret 1.1s steps(1,end) infinite}',
      '@keyframes luc-caret{0%,49.9%{opacity:1}50%,100%{opacity:0}}',
      /* 新会话按钮：和聊天气泡同款的全息渐变边框 + 像素倒角 */
      '.wtg9ga_newSession{',
      '  background:',
      '    linear-gradient(135deg,#c9f2ff 0%,#e8d8ff 46%,#ffd3e6 100%) padding-box,',
      '    linear-gradient(140deg,#9fe6ff,#c9a6f0 55%,#f2a9ce) border-box !important;',
      '  border:2px solid transparent !important;border-radius:0 !important;',
      '  box-shadow:none !important;',
      '  clip-path:polygon(0 8px,4px 8px,4px 4px,8px 4px,8px 0,calc(100% - 8px) 0,calc(100% - 8px) 4px,calc(100% - 4px) 4px,calc(100% - 4px) 8px,100% 8px,100% calc(100% - 8px),calc(100% - 4px) calc(100% - 8px),calc(100% - 4px) calc(100% - 4px),calc(100% - 8px) calc(100% - 4px),calc(100% - 8px) 100%,8px 100%,8px calc(100% - 4px),4px calc(100% - 4px),4px calc(100% - 8px),0 calc(100% - 8px)) !important;',
      '  filter:drop-shadow(0 0 6px rgba(143,220,240,.7)) drop-shadow(0 0 12px rgba(242,169,206,.32)) !important}',
      '.wtg9ga_newSession:hover{filter:drop-shadow(0 0 9px rgba(143,220,240,.95)) !important}',
      '.wtg9ga_newSession *{color:#3a1f33 !important}',
      '.wtg9ga_newSessionText{font-weight:700 !important;text-shadow:0 1px 0 rgba(255,255,255,.7)}',
      '.wtg9ga_newSession::after{color:#8f2f5f !important;text-shadow:0 0 6px rgba(242,169,206,.6) !important}',
      '.wtg9ga_railMark > *{display:none !important}',
      '.wtg9ga_railMark{background:url("' + MARK + '") center/contain no-repeat}',
      /*
       * Right-sidebar tool cards («工作区文件 / 新建终端 / 浏览器 / 更多工具»).
       *
       * The host paints them with `--dsw-alias-bg-layer-1`, a translucent "glass" layer, so with the
       * video backdrop behind them the titles were hard to read. Opaque per scheme instead — white
       * on light, the theme's deep surface on dark. The hook is the attribute the host puts on each
       * card button (`data-sidebar-right-guide-entry`, see ui-sidebar-right `EntryBox`), so no
       * hashed class is involved. Hover and the expanded "更多工具" state stay distinguishable but
       * equally opaque.
       */
      '[data-sidebar-right-guide-entry]{background:#ffffff !important}',
      '[data-sidebar-right-guide-entry]:hover,',
      '[data-sidebar-right-guide-entry][aria-expanded="true"]{background:#f1eefb !important}',
      'body[data-ds-dark-theme] [data-sidebar-right-guide-entry]{background:#15223a !important}',
      'body[data-ds-dark-theme] [data-sidebar-right-guide-entry]:hover,',
      'body[data-ds-dark-theme] [data-sidebar-right-guide-entry][aria-expanded="true"]{',
      '  background:#1d2c47 !important}',
      /*
       * New-conversation hero (ui-conversation `HeroShell`).
       *
       * Host markup: `<div .WOwLGG_headline> <span .WOwLGG_fishHitbox><svg .WOwLGG_fish/></span>
       * <span .WOwLGG_titleGroup><span>headline text</span><span .WOwLGG_previewBadge/></span></div>`.
       * The headline text is an unclassed span, so it is zero-sized and repainted through `::after`
       * at the host's own 26px/32px. The fish is hidden and her face takes its place on the hitbox,
       * keeping the hover hit area (the swim animation just has nothing to animate).
       */
      '.WOwLGG_fishHitbox{width:52px;height:52px;transform-origin:50% 60%;',
      '  background:url("data:image/webp;base64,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") center/contain no-repeat}',
      '.WOwLGG_fish{display:none !important}',
      '.WOwLGG_fish{display:none !important}',
      /*
       * Pixel face for the headline: 36px is 3 × 12, one of the sizes where the bitmap glyphs stay
       * crisp (HANDOFF §5 #8). Weight is pinned to 400 so the browser does not synthesise a bold and
       * blur the pixels. Line-height grows with the font (44px) or the taller head line box would
       * clip the glyphs; the 52px portrait still sets the row height, so the layout does not jump.
       *
       * White fill with a black outline, drawn as eight `text-shadow` offsets rather than
       * `-webkit-text-stroke`: the stroke is centred on the glyph outline, which would eat half the
       * white core and antialias the pixel edges, while shadows sit entirely outside the fill. The
       * ring is 3px to stay proportional to the 36px face.
       */
      /* Headline copy and ring are owned by the rule near the top of this sheet. */
      /*
       * The shipped swim animation targets the (now hidden) fish svg, so the hover wobble is
       * re-created here on the hitbox itself. Own keyframes on purpose: the host's
       * `WOwLGG_hero-fish-swim` name is just as build-hashed as the class next to it.
       */
      '@keyframes luc-hero-swim{0%,to{transform:none}',
      '  35%{transform:rotate(-4deg) translate(-.4px,-.9px)}',
      '  70%{transform:rotate(1.6deg) translate(.3px,.2px)}}',
      '@media (hover:hover) and (prefers-reduced-motion:no-preference){',
      '  .WOwLGG_fishHitbox:hover{animation:1.6s ease-in-out infinite luc-hero-swim}}',
      /*
       * Collapsed sidebar on Windows. `collapsedWidth` is 0 there (not the 56px icon rail macOS
       * gets), so the whole column disappears and the only controls left are two 28px buttons the
       * sidebar re-parks as `position:fixed` INSIDE the title band: the toggle at left:12 and the
       * new-session button at left:48 (`[data-windows-titlebar] .wtg9ga_collapsed …` in ui-sidebar).
       * Our window-icon square sits at left:9 and would cover the toggle, and the logo row keeps
       * `overflow:visible` at height 0, so the 26px wordmark spills across both buttons. The frame
       * floats above the app by design, so the only lever is to step the art aside; the fake menu
       * row follows `--dsh-windows-menu-start` and needs no rule of its own.
       */
      'html:has([data-sidebar-collapsed]) #luc-frame .luc-frame-avatar{display:none}',
      '.wtg9ga_root.wtg9ga_collapsed .luc-mark,',
      '.wtg9ga_root.wtg9ga_collapsed .luc-brand-row{display:none !important}',
      /* Same 28px cell as the toggle: a bare icon button, not a purple block in the native band. */
      '[data-windows-titlebar] .wtg9ga_root.wtg9ga_collapsed .wtg9ga_newSession{',
      '  background:none !important;border-color:transparent !important;box-shadow:none !important;',
      '  border-radius:6px !important;color:#3a1f33 !important}',
      '[data-windows-titlebar] .wtg9ga_root.wtg9ga_collapsed .wtg9ga_newSession:hover{',
      '  background:rgba(255,255,255,.5) !important}',
      /* The host paints the rail icons with `label-secondary`; on the lavender band that is a
       * mid-purple on mid-purple, so pin the rail glyphs to the frame's ink colour instead. */
      'html[data-windows-titlebar]:has([data-sidebar-collapsed]) .wtg9ga_collapsed .wtg9ga_toggle{',
      '  color:#3a1f33 !important}',
    ].join('\n');

    /**
     * Insert the looping backdrop as body's first child (`z-index:-1` paints it under the app).
     *
     * At a cold start the client entry can run before `document.body` exists, so the insert
     * retries instead of silently giving up — that was why the layer appeared after a reload
     * but not after a restart. A slow watchdog re-inserts once if hydration drops the node.
     *
     * @returns {() => void} disposer removing the layer and its stylesheet.
     */
    function mountBackdrop() {
      if (typeof document === 'undefined') return function () {};

      let cancelled = false;
      let timer = 0;
      let style = null;
      let wrap = null;
      let frame = null;

      function insert() {
        try {
          insertRaw();
        } catch (error) {
          lastMountError = String(error && error.message ? error.message : error);
          console.error('[lucia-theme] backdrop mount failed', error);
        }
      }

      function insertRaw() {
        if (cancelled) return;
        if (!document.body) {
          timer = setTimeout(insert, 40);
          return;
        }

        /* Re-assert every piece: a cold start can drop one of them, or drop all three. */
        const liveBackdrop = document.getElementById('luc-backdrop');
        const liveFrame = document.getElementById('luc-frame');
        const styleOk = style !== null && style.isConnected;
        if (liveBackdrop && liveFrame && styleOk) return;
        if (liveBackdrop) liveBackdrop.remove();
        if (liveFrame) liveFrame.remove();

        const head = document.head || document.documentElement;
        if (!styleOk) {
          style = document.createElement('style');
          style.setAttribute('data-lucia-backdrop', '');
          style.textContent = BACKDROP_CSS + FRAME_CSS + '\n' + LUCIA_SKIN;
          if (head) head.appendChild(style);
        }

        wrap = document.createElement('div');
        wrap.id = 'luc-backdrop';
        wrap.setAttribute('aria-hidden', 'true');

        const video = document.createElement('video');
        video.setAttribute('src', sceneSrc(lookState.scene));
        video.muted = true;
        video.defaultMuted = true;
        video.loop = true;
        video.autoplay = true;
        video.playsInline = true;
        video.preload = 'auto';
        video.setAttribute('muted', '');
        video.setAttribute('playsinline', '');
        video.setAttribute('disablepictureinpicture', '');

        const start = function () {
          try {
            const playing = video.play();
            if (playing && playing.catch) playing.catch(function () {});
          } catch (error) {
            /* the gradient stays as the fallback */
          }
        };
        video.addEventListener('loadeddata', start);
        video.addEventListener('canplay', start);
        video.addEventListener('error', function () {
          console.error('[lucia-theme] backdrop video failed to load: ' + video.getAttribute('src'));
        });

        wrap.appendChild(video);
        const veil = document.createElement('div');
        veil.className = 'luc-veil';
        wrap.appendChild(veil);

        document.body.insertBefore(wrap, document.body.firstChild);
        /* Apply the stored video strength and veil right away, not only after the first look change. */
        applyBackdropLook(lookState);

        /* Whole-window frame: our own fixed overlay, above the app but click-through. */
        frame = document.createElement('div');
        frame.id = 'luc-frame';
        frame.setAttribute('aria-hidden', 'true');
        const bar = document.createElement('div');
        bar.className = 'luc-frame-top';

        const avatar = document.createElement('div');
        avatar.className = 'luc-frame-avatar';
        const avatarImg = document.createElement('img');
        avatarImg.src = MARK;
        avatarImg.alt = '';
        avatar.appendChild(avatarImg);
        bar.appendChild(avatar);

        const fakeMenu = document.createElement('div');
        fakeMenu.className = 'luc-menu-fake';
        ['应用', '编辑'].forEach(function (label) {
          const chip = document.createElement('b');
          chip.textContent = label;
          fakeMenu.appendChild(chip);
        });
        bar.appendChild(fakeMenu);

        /* Dark plate behind the native window controls so their white glyphs stay readable. */
        const winctlBack = document.createElement('div');
        winctlBack.className = 'luc-winctl-back';
        bar.appendChild(winctlBack);

        const statusPlate = document.createElement('div');
        statusPlate.className = 'luc-status';
        const statusText = document.createElement('span');
        statusText.textContent = clampStatus(lookState.status) || pickLine(phaseName);
        statusText.style.color = PHASES_LUCIA[phaseName].color;
        statusPlate.appendChild(statusText);
        bar.appendChild(statusPlate);

        /*
         * Dial key. Lives in the frame's status plate, not in the composer dock: the dock's slot is
         * not rendered until a conversation has a first message, and a fresh chat must still be
         * able to connect. Kept as a child of the plate so it cannot overlap the status text.
         */
        const dialKey = document.createElement('button');
        dialKey.type = 'button';
        dialKey.className = lookState.persona === true ? 'luc-dial-key is-on' : 'luc-dial-key';
        dialKey.textContent = lookState.persona === true ? '正在与露西亚共鸣' : dialVerb();
        dialKey.title = lookState.persona === true ? '正在与露西亚共鸣（点击结束）' : (dialVerb() + '（开启角色扮演）');
        dialKey.addEventListener('click', function (event) {
          event.preventDefault();
          event.stopPropagation();
          try {
            togglePersona();
          } catch (error) {
            console.warn('[lucia-theme] dial key failed:', error);
          }
        });
        bar.appendChild(dialKey);

        frame.appendChild(bar);
        document.body.appendChild(frame);

        /*
         * Size the window-control plate from the platform's own titlebar geometry instead of a
         * constant: `windowControlsOverlay` reports the rect the page may use, so the difference
         * against `innerWidth` is exactly the control cluster — at any DPI, and for any button
         * count. Without that API (plain browser) fall back to 3 × 46px.
         */
        function paintWinctl() {
          const plate = frame && frame.querySelector('.luc-winctl-back');
          if (!plate) return;
          const overlay = navigator.windowControlsOverlay;
          if (overlay && overlay.visible) {
            try {
              const rect = overlay.getTitlebarAreaRect();
              if (rect.x > 1) {
                /* Controls on the left (macOS traffic lights): nothing to back here. */
                plate.style.display = 'none';
                dialKey.style.right = '10px';
                return;
              }
              const width = Math.max(0, Math.round(window.innerWidth - rect.width));
              if (width > 20) {
                plate.style.display = 'block';
                plate.style.width = width + 'px';
                dialKey.style.right = width + 10 + 'px';
                return;
              }
            } catch (error) {
              /* fall through to the constant */
            }
          }
          plate.style.display = 'block';
          plate.style.width = '138px';
          dialKey.style.right = '148px';
        }
        paintWinctl();
        if (detachWinctl) detachWinctl();
        const overlayApi = navigator.windowControlsOverlay;
        window.addEventListener('resize', paintWinctl);
        if (overlayApi && overlayApi.addEventListener) overlayApi.addEventListener('geometrychange', paintWinctl);
        detachWinctl = function () {
          window.removeEventListener('resize', paintWinctl);
          if (overlayApi && overlayApi.removeEventListener) {
            overlayApi.removeEventListener('geometrychange', paintWinctl);
          }
        };

        start();
        applyBackdropLook(lookState);
        console.info('[lucia-theme] backdrop mounted');
      }

      insert();
      remountOverlay = insert;
      if (typeof document !== 'undefined' && document.documentElement) {
        document.documentElement.classList.toggle('luc-frame-on', lookState.frame !== false);
      }

      /*
       * Hover for the decorative menu chips without giving them pointer events: the frame stays
       * click-through, this listener only reads coordinates and toggles `is-hot`.
       */
      let hotChip = null;
      let detachWinctl = null;
      function trackChips(event) {
        if (cancelled || !document.body) return;
        const chips = document.querySelectorAll('#luc-frame .luc-menu-fake b');
        /* Inflate the hit box: the hover state scales the chip down, and testing the shrunken rect
           would flip the state on and off while the pointer sits near the edge. */
        const pad = 6;
        let next = null;
        for (let index = 0; index < chips.length; index += 1) {
          const rect = chips[index].getBoundingClientRect();
          if (
            event.clientX >= rect.left - pad && event.clientX <= rect.right + pad &&
            event.clientY >= rect.top - pad && event.clientY <= rect.bottom + pad
          ) {
            next = chips[index];
            break;
          }
        }
        if (next === hotChip) return;
        if (hotChip) hotChip.classList.remove('is-hot');
        hotChip = next;
        if (hotChip) hotChip.classList.add('is-hot');
      }
      window.addEventListener('pointermove', trackChips, { passive: true });

      /*
       * Keep asserting the layers for the first 20s: a cold start can mount the app, replace body
       * children, or drop the stylesheet after our first attempt, and there is no refresh path on
       * the desktop shell to recover manually.
       */
      const watchdog = setInterval(function () {
        if (cancelled) return;
        if (!document.body) return;
        if (!document.getElementById('luc-backdrop') || !document.getElementById('luc-frame')) insert();
      }, 1200);
      const watchdogStop = setTimeout(function () {
        clearInterval(watchdog);
      }, 20000);

      return function () {
        cancelled = true;
        clearTimeout(timer);
        clearInterval(watchdog);
        clearTimeout(watchdogStop);
        window.removeEventListener('pointermove', trackChips);
        if (detachWinctl) detachWinctl();
        if (hotChip) hotChip.classList.remove('is-hot');
        if (wrap) wrap.remove();
        if (frame) frame.remove();
        if (style) style.remove();
      };
    }

    /**
     * Boot animation: one full-screen clip, dismissed by a click/key or by its own end.
     *
     * Every exit path is defensive — a blocked autoplay, a decode error, or a clip that never ends
     * must all release the overlay, otherwise the user is stuck behind it until a restart.
     */
    /**
     * Tag the settings dialog with `luc-panel-skin` the moment it is inserted.
     *
     * A MutationObserver (not a poll) reacts in the same task as the insertion, so the class is on
     * the node before its first paint — no flicker. Only the dialog's own background is overridden;
     * text and controls keep their theme colours, so the dark scheme stays usable.
     */
    function startPanelSkin() {
      if (typeof document === 'undefined' || typeof MutationObserver === 'undefined') {
        return function () {};
      }
      const marks = ['账号与余额', 'Agent 预设', '内置插件'];
      function isSettingsDialog(node) {
        if (!node || node.nodeType !== 1) return false;
        const dialogs = node.matches && node.matches('[role="dialog"]') ? [node] : node.querySelectorAll ? node.querySelectorAll('[role="dialog"]') : [];
        for (let index = 0; index < dialogs.length; index += 1) {
          const dialog = dialogs[index];
          if (dialog.classList.contains('luc-panel-skin')) continue;
          const text = dialog.textContent || '';
          for (let m = 0; m < marks.length; m += 1) {
            if (text.indexOf(marks[m]) !== -1) return dialog;
          }
        }
        return false;
      }
      function tag(node) {
        const dialog = isSettingsDialog(node);
        if (dialog) dialog.classList.add('luc-panel-skin');
      }
      tag(document.body);
      const observer = new MutationObserver(function (records) {
        for (let index = 0; index < records.length; index += 1) {
          const added = records[index].addedNodes;
          for (let n = 0; n < added.length; n += 1) tag(added[n]);
        }
      });
      observer.observe(document.body, { childList: true, subtree: true });
      return function () {
        observer.disconnect();
      };
    }

    /*
     * Reasoning-effort picker → segmented slider.
     *
     * The host (ui-model-selection) renders that choice as a vertical menu of `_9r0rkG_option`
     * rows. Nothing identifies the menu as *the effort menu*, so recognition is by content: a menu
     * whose every option is one of the known effort labels. Only such a menu gets the marker class;
     * every other menu (model list, provider list) is left exactly as shipped.
     *
     * `_9r0rkG` is build-hashed — re-check it after a DSH upgrade, like `wtg9ga_*` / `an3WzG_*`.
     */
    const EFFORT_MENU_CLASS = '_9r0rkG_menu';
    const EFFORT_OPTION_CLASS = '_9r0rkG_option';
    const EFFORT_LABELS = [
      'off', 'low', 'medium', 'mid', 'high', 'max', 'minimal',
      '关闭', '低', '中', '中等', '高', '最高', '最低',
    ];

    /** True when every option in this menu is a reasoning-effort level (3–6 of them). */
    function isEffortMenu(menu) {
      if (!menu || typeof menu.querySelectorAll !== 'function') return false;
      const options = menu.querySelectorAll('.' + EFFORT_OPTION_CLASS);
      if (options.length < 3 || options.length > 6) return false;
      for (let index = 0; index < options.length; index += 1) {
        const label = String(options[index].textContent || '').trim().toLowerCase();
        if (EFFORT_LABELS.indexOf(label) === -1) return false;
      }
      return true;
    }

    /** Mark this menu (and any effort menu inside `scope`) as the slider. */
    function tagEffortMenus(scope) {
      if (!scope || typeof scope.querySelectorAll !== 'function') return;
      const menus = scope.querySelectorAll('.' + EFFORT_MENU_CLASS);
      for (let index = 0; index < menus.length; index += 1) {
        const menu = menus[index];
        if (menu.classList.contains('luc-effort-slider')) continue;
        if (!isEffortMenu(menu)) continue;
        menu.classList.add('luc-effort-slider');
        attachEffortDrag(menu);
      }
    }

    /**
     * Make the segmented slider draggable: press anywhere on the track, drag across the levels,
     * release to commit.
     *
     * The browser dispatches `click` on the common ancestor of press and release, so a native click
     * can never commit a drag. Instead the release point decides: if it moved to another level we
     * synthesise `.click()` on that option; if it never left the pressed level the native click is
     * left alone (committing twice would fire two model selections).
     *
     * Deliberately **no** `setPointerCapture`: capture retargets `pointerup` — and in Chromium the
     * `click` that follows it — to the capturing element, which would swallow the host's own
     * `onClick` on the option and break ordinary clicking. The move/up listeners are attached to
     * `window` for the duration of a press instead, and always removed again.
     * @param {HTMLElement} menu the tagged menu element.
     */
    function attachEffortDrag(menu) {
      if (!menu || menu.dataset.yrmDrag === 'on') return;
      menu.dataset.yrmDrag = 'on';

      let pressed = false;
      let pressedOption = null;

      function options() {
        return Array.prototype.slice.call(menu.querySelectorAll('.' + EFFORT_OPTION_CLASS));
      }

      /** The option under a viewport point, or null when the point is outside every segment. */
      function optionAt(x, y) {
        if (typeof document.elementFromPoint !== 'function') return null;
        const hit = document.elementFromPoint(x, y);
        const option = hit && typeof hit.closest === 'function' ? hit.closest('.' + EFFORT_OPTION_CLASS) : null;
        return option && menu.contains(option) ? option : null;
      }

      /** Show the "thumb follows the pointer" highlight on one segment (null clears it). */
      function highlight(option) {
        const list = options();
        for (let index = 0; index < list.length; index += 1) {
          const each = list[index];
          if (each === option) each.classList.add('luc-drag-target');
          else each.classList.remove('luc-drag-target');
        }
        menu.classList.toggle('is-dragging', !!option);
      }

      function detach() {
        window.removeEventListener('pointermove', onPointerMove, true);
        window.removeEventListener('pointerup', onPointerUp, true);
        window.removeEventListener('pointercancel', onPointerCancel, true);
      }

      function reset() {
        pressed = false;
        pressedOption = null;
        highlight(null);
        detach();
      }

      function onPointerDown(event) {
        if (event.button !== undefined && event.button !== 0) return;
        if (!menu.isConnected) return;
        pressed = true;
        pressedOption = optionAt(event.clientX, event.clientY);
        highlight(pressedOption);
        /* Capture phase, so a drag over nested nodes is still seen; native click stays untouched. */
        window.addEventListener('pointermove', onPointerMove, true);
        window.addEventListener('pointerup', onPointerUp, true);
        window.addEventListener('pointercancel', onPointerCancel, true);
      }

      function onPointerMove(event) {
        if (!pressed) return;
        if (!menu.isConnected) {
          reset();
          return;
        }
        highlight(optionAt(event.clientX, event.clientY) || pressedOption);
      }

      function onPointerUp(event) {
        if (!pressed) return;
        const target = optionAt(event.clientX, event.clientY);
        const origin = pressedOption;
        reset();
        /* Same segment as the press: the host's own click handles it, exactly as before. */
        if (!target || target === origin) return;
        target.click();
      }

      function onPointerCancel() {
        if (pressed) reset();
      }

      menu.addEventListener('pointerdown', onPointerDown);
    }

    /**
     * Watch for the effort menu and tag it before its first paint. A MutationObserver (not a poll)
     * keeps it in the same task as the insertion, so there is no flash of the vertical list.
     * @returns {() => void} disposer.
     */
    function startEffortSlider() {
      if (typeof document === 'undefined' || typeof MutationObserver === 'undefined') {
        return function () {};
      }
      let observer = null;
      let retry = 0;
      function attach() {
        if (!document.body) {
          retry = window.setTimeout(attach, 300);
          return;
        }
        tagEffortMenus(document.body);
        observer = new MutationObserver(function (records) {
          for (let index = 0; index < records.length; index += 1) {
            const added = records[index].addedNodes;
            for (let n = 0; n < added.length; n += 1) {
              const node = added[n];
              if (!node || node.nodeType !== 1) continue;
              /* A menu can be inserted empty and filled a moment later, so resolve upwards too. */
              const owner = typeof node.closest === 'function' ? node.closest('.' + EFFORT_MENU_CLASS) : null;
              if (owner) {
                if (isEffortMenu(owner) && !owner.classList.contains('luc-effort-slider')) {
                  owner.classList.add('luc-effort-slider');
                  attachEffortDrag(owner);
                }
                continue;
              }
              tagEffortMenus(node);
            }
          }
        });
        observer.observe(document.body, { childList: true, subtree: true });
      }
      attach();
      return function () {
        if (retry) window.clearTimeout(retry);
        if (observer) observer.disconnect();
      };
    }

    function mountSplash() {
      if (splashShown) return;
      if (typeof document === 'undefined') return;
      /* The host's early boot screen is only the prelude.  When the real
         two-wallpaper title sequence mounts, take the prelude out cleanly so
         both screens can never race or stack. */
      const early = document.getElementById('luc-early');
      if (early && early.parentNode) early.parentNode.removeChild(early);
      document.documentElement.classList.remove('luc-early');
      

      function build() {
        splashShown = true;
        const style = document.createElement('style');
        style.setAttribute('data-lucia-splash', '');
        style.textContent = SPLASH_CSS + '\n' + LUCIA_SKIN;
        document.head.appendChild(style);

        const layer = document.createElement('div');
        layer.id = 'luc-splash';

        const wantSound = lookState.splashSound !== false;
        /* 单片花嫁2：boot.mp4 是这张花嫁2壁纸的带原声开屏版，不再轮播。 */
        const videos = SPLASH_SOURCES.map(function (src, index) {
          const video = document.createElement('video');
          video.className = index === 0 ? 'luc-splash-media is-live' : 'luc-splash-media';
          video.setAttribute('src', src);
          video.muted = index !== 0 || !wantSound;
          video.volume = 1;
          video.playsInline = true;
          video.autoplay = true;
          video.preload = 'auto';
          video.loop = true;
          if (video.muted) {
            video.defaultMuted = true;
            video.setAttribute('muted', '');
          }
          video.setAttribute('playsinline', '');
          video.addEventListener('error', function () { video.style.visibility = 'hidden'; });
          layer.appendChild(video);
          return video;
        });

        const veil = document.createElement('div');
        veil.className = 'luc-splash-veil';
        layer.appendChild(veil);

        const flash = document.createElement('div');
        flash.className = 'luc-splash-flash';
        layer.appendChild(flash);

        const bloom = document.createElement('div');
        bloom.className = 'luc-splash-bloom';
        layer.appendChild(bloom);

        const petals = document.createElement('div');
        petals.className = 'luc-splash-petals';
        for (let index = 0; index < 14; index += 1) {
          const petal = document.createElement('i');
          petal.style.setProperty('--x', (Math.random() * 100).toFixed(1) + '%');
          petal.style.setProperty('--w', (6 + Math.random() * 7).toFixed(0) + 'px');
          petal.style.setProperty('--h', (9 + Math.random() * 10).toFixed(0) + 'px');
          petal.style.setProperty('--dx', (Math.random() * 160 - 80).toFixed(0) + 'px');
          petal.style.setProperty('--rot', (Math.random() * 420 - 210).toFixed(0) + 'deg');
          petal.style.setProperty('--t', (1.6 + Math.random() * 0.9).toFixed(2) + 's');
          petal.style.setProperty('--d', (Math.random() * 0.35).toFixed(2) + 's');
          petals.appendChild(petal);
        }
        layer.appendChild(petals);

        const copy = document.createElement('div');
        copy.className = 'luc-splash-copy';
        const kicker = document.createElement('span');
        kicker.className = 'k';
        kicker.textContent = 'LUCIA · PYROATH';
        const title = document.createElement('b');
        ['\u9732', '\u897F', '\u4E9A'].forEach(function (char) {
          const glyph = document.createElement('span');
          glyph.textContent = char;
          title.appendChild(glyph);
        });
        const quote = document.createElement('em');
        quote.textContent = '我会记得你，直到红莲熄灭的那一天';
        copy.appendChild(kicker);
        copy.appendChild(title);
        copy.appendChild(quote);
        layer.appendChild(copy);


        document.body.appendChild(layer);

        let finished = false;
        let guard = 0;
        let auto = 0;

        /**
         * Outro: petals drift up, a soft bloom blooms, the still dims and the copy sinks — the app
         * underneath is already painted, so it simply becomes visible as the film fades.
         */
        function finish() {
          if (finished) return;
          finished = true;
          clearTimeout(guard);
          clearTimeout(auto);
          window.removeEventListener('keydown', finish);
          layer.dataset.outro = 'true';
          layer.style.cursor = 'default';
          for (let index = 0; index < videos.length; index += 1) videos[index].muted = true;
          setTimeout(function () { layer.classList.add('is-done'); }, 1150);
          setTimeout(function () { layer.remove(); style.remove(); }, 2050);
        }

        layer.addEventListener('pointerdown', finish);
        window.addEventListener('keydown', finish);
        /* Hard cap: broken media must not hold the app hostage. */
        guard = setTimeout(finish, 90000);
        /* One wallpaper: hold the title picture for 6.4s, then hand off to the app. */
        auto = setTimeout(finish, SPLASH_TOTAL_MS);

        for (let index = 0; index < videos.length; index += 1) {
          const item = videos[index];
          try {
            const playing = item.play();
            if (playing && playing.catch) {
              playing.catch(function () {
                /* Sound refused (plain browser): retry muted so the picture still plays. */
                if (!item.muted) {
                  item.muted = true;
                  item.setAttribute('muted', '');
                  const retry = item.play();
                  if (retry && retry.catch) retry.catch(function () { item.style.visibility = 'hidden'; });
                  return;
                }
                item.style.visibility = 'hidden';
              });
            }
          } catch (error) {
            item.style.visibility = 'hidden';
          }
        }
      }

      if (document.body) {
        build();
        return;
      }
      let tries = 0;
      (function waitBody() {
        if (document.body) {
          build();
          return;
        }
        tries += 1;
        if (tries < 200) setTimeout(waitBody, 30);
      })();
    }

    /* Surface tokens carry alpha so the video backdrop shows through; the settings page scales it. */
    const SURFACE_TOKENS = {
      '--dsw-alias-bg-base': { light: [255, 250, 252, 0], dark: [255, 250, 252, 0] },
      /* Raised surfaces (cards, dialogs, menus) stay close to opaque so text on them reads. */
      '--dsw-alias-bg-layer-1': { light: [255, 255, 255, 0.96], dark: [12, 20, 33, 0.94] },
      '--dsw-alias-bg-layer-2': { light: [236, 241, 251, 0.93], dark: [18, 29, 47, 0.9] },
      '--dsw-alias-bg-overlay': { light: [255, 255, 255, 0.99], dark: [21, 34, 58, 0.97] },
      '--dsw-specific-sidebar-fill': { light: [233, 239, 249, 0.7], dark: [4, 7, 13, 0.52] },
    };

    const OPAQUE_TOKENS = {
      '--dsw-alias-border-l1': { light: '#CBD6E8', dark: '#20304A' },
      '--dsw-alias-border-l2': { light: '#A3B4D0', dark: '#2B5578' },
      '--dsw-alias-brand-primary': { light: '#2456D6', dark: '#3E7BFF' },
      '--dsw-alias-label-primary': { light: '#121A2B', dark: '#E7F3FF' },
      '--dsw-alias-label-secondary': { light: '#5A6880', dark: '#8FA4C6' },
      '--dsw-alias-state-error-primary': { light: '#D63A63', dark: '#FF5C7E' },
      '--dsw-alias-state-idle-primary': { light: '#8592AA', dark: '#4A5A78' },
      '--dsw-alias-state-success-primary': { light: '#128A6B', dark: '#34E3A4' },
      '--dsw-alias-state-warn-primary': { light: '#B8791A', dark: '#FFC24B' },
    };

    /** `scale` 1 keeps the palette's own alpha, 0 makes the surface fully invisible. */
    function rgbaOf(parts, scale) {
      const alpha = Math.max(0, Math.min(1, parts[3] * scale));
      return 'rgba(' + parts[0] + ',' + parts[1] + ',' + parts[2] + ',' + alpha.toFixed(3) + ')';
    }

    function buildTokens(surfacePercent) {
      const scale = Math.max(0, Math.min(1, surfacePercent / 100));
      const out = {};
      Object.keys(SURFACE_TOKENS).forEach(function (key) {
        const pair = SURFACE_TOKENS[key];
        out[key] = { light: rgbaOf(pair.light, scale), dark: rgbaOf(pair.dark, scale) };
      });
      Object.keys(OPAQUE_TOKENS).forEach(function (key) {
        out[key] = OPAQUE_TOKENS[key];
      });
      return out;
    }

    /*
     * Author-side preset recorder. The shipped look is **not** read from disk: `build.py` bakes
     * `assets/preset.json` into this bundle as `PRESET`, because a marketplace install is a
     * read-only package and the look has to travel inside `client.js`. This route exists only so
     * the owner can re-record the preset from the running app while developing (HANDOFF §4).
     */
    const PREF_ROUTE = '/lucia-theme/preset';
    /* One stored look: surface strength (tokens), video strength, a scrim, and the title-bar line. */
    const LOOK_KEY = 'lucia-theme.look.v1';
    const STATUS_MAX = 80;
    /*
     * Tone names for the segments that are not 露西亚 speaking (an intruder on her line).
     * Each maps to a glow rule in `FRAME_CSS` — `.luc-tone-alien` (red) / `.luc-tone-ghost` (green).
     */
    const TONE_ALIEN = 'alien';
    const TONE_GHOST = 'ghost';
    /* Idle chatter: the title-bar line rotates through these while the agent is not working. */
        const LUCIA_IDLE_LINES = [
      '我会记得你，直到红莲熄灭的那一天。',
      '誓约不是誓言，是我选择守护你的每一天。',
      '深红燃烧过的地方，留下过我的名字。',
      '记忆会消失，但你仍然是我要守护的人。',
      '红莲不灭，誓约不止。',
      '我不怕战斗，只怕忘记你曾存在过。',
      '以这身躯为誓，守护你到时间尽头。',
      '玫瑰会凋零，但我的誓约不会。',
      '每一次燃烧，都是为了再次确认你的温度。',
    ];
    const PHASES_LUCIA = {
      idle: { lines: LUCIA_IDLE_LINES, interval: 20000, color: '#D8A5A0' },
      working: { lines: LUCIA_IDLE_LINES, interval: 10000, color: '#E8B4B0' },
      approval: { lines: LUCIA_IDLE_LINES, interval: 10000, color: '#FFE1E6' },
      error: { lines: LUCIA_IDLE_LINES, interval: 10000, color: '#C94F5C' },
    };

    const pickIndex = { idle: -1, working: -1, approval: -1, error: -1 };
    let lineCursor = -1;
    let phaseName = 'idle';
    let phaseTimer = 0;
    /* Per-character typing of the plate text. */
    const TYPE_MS = 42;
    let typeTimer = 0;
    let typeToken = 0;

    /*
     * `LOOK_DEFAULTS` is only the last-resort fallback (broken/absent preset). The shipped look is
     * `PRESET`, baked in at build time from `assets/preset.json`, so every install — and every
     * "restore defaults" — lands on the author's own tuning rather than on neutral 100/100/0.
     */
    const LOOK_DEFAULTS = {
      surface: 100,
      video: 100,
      veil: 0,
      status: '',
      frame: true,
      scene: 1,
      splash: true,
      splashSound: true,
      /* Persona is off until the owner unlocks it with the code; work role-play is a second opt-in. */
      persona: false,
      personaWork: false,
    };
    /* Injected by build.py: `assets/preset.json`. Never fetched, never written at runtime. */
    const PRESET = {"version": 1, "look": {"surface": 50, "video": 100, "veil": 14, "status": "", "frame": true, "scene": 1, "splash": true, "splashSound": true, "persona": false, "personaWork": false}, "face": 0};
    let lookState = Object.assign({}, LOOK_DEFAULTS);
    let themeSeat = null;
    let surfaceOff = null;
    let extraOff = null;
    let lastMountError = null;
    let lastThemeError = null;

    /*
     * Surface tokens outside the documented 14. Dialogs and popovers paint with these
     * (`--dsw-specific-menu` is the panel surface), so leaving them unset keeps every modal as
     * translucent as the page background. Applied as a separate layer: if the theme service rejects
     * an unknown name, the base layer still lands.
     */
    const EXTRA_TOKENS = {
      '--dsw-specific-menu': { light: 'rgba(255,255,255,.99)', dark: 'rgba(21,34,58,.97)' },
      '--dsw-specific-input-major': { light: '#ffffff', dark: 'rgba(14,23,38,.97)' },
      '--dsw-specific-selector': { light: '#fdf0f6', dark: 'rgba(30,44,70,.96)' },
      '--dsw-specific-bubble': { light: 'rgba(255,255,255,.88)', dark: 'rgba(24,38,60,.72)' },
    };

    /* The dial number belongs to Lucia: an empty channel that still answers. */
    const DIAL_NUMBER = '';
    function dialNo() { return DIAL_NUMBER; }
    function dialVerb() { return '共鸣'; }

    function clampPercent(value, fallback) {
      const number = typeof value === 'number' ? value : Number(value);
      if (!Number.isFinite(number)) return fallback;
      return Math.max(0, Math.min(100, Math.round(number)));
    }

    function clampStatus(value) {
      if (typeof value !== 'string') return '';
      return value.trim().slice(0, STATUS_MAX);
    }

    /** Next line for one phase, never the same one twice in a row. */
    function pickLine(name) {
      const table = PHASES_LUCIA;
      const conf = table[name];
      if (!conf || conf.lines.length === 0) return '';
      const lines = conf.lines;
      /* Strict order: one shared cursor so a phase change cannot restart the cycle. */
      lineCursor = (lineCursor + 1) % lines.length;
      pickIndex[name] = lineCursor;
      return lines[lineCursor];
    }

    /**
     * Shape one parsed blob into a complete look, clamping every field.
     *
     * Shared by `loadLook` (localStorage) and the prefs-file import, so a hand-edited or stale file
     * can never put an out-of-range value into the theme layer.
     * @param {unknown} parsed decoded JSON, of unknown shape.
     * @returns {object} a full look object.
     */
    function normalizeLook(parsed) {
      const source = parsed && typeof parsed === 'object' ? parsed : {};
      return {
        surface: clampPercent(source.surface, LOOK_DEFAULTS.surface),
        video: clampPercent(source.video, LOOK_DEFAULTS.video),
        veil: clampPercent(source.veil, LOOK_DEFAULTS.veil),
        status: clampStatus(source.status),
        frame: source.frame !== false,
        scene: Math.max(1, Math.min(SCENE_LIST.length, Number(source.scene) || 1)),
        splash: source.splash !== false,
        splashSound: source.splashSound !== false,
        persona: source.persona === true,
        personaWork: source.personaWork === true,
      };
    }

    /** Raw stored look, or null when this origin has never saved one. */
    function readStoredLook() {
      try {
        const now = window.localStorage.getItem(LOOK_KEY);
        if (now !== null) return now;
        /* Pre-1.2 key, from when the package was still named `dsh-lucia-legacy-theme`. */
        return window.localStorage.getItem('lucia-legacy-theme.look.v1');
      } catch (error) {
        return null;
      }
    }

    /**
     * The shipped look, as a complete look object.
     *
     * The persona switches are ordinary fields here: the card is part of what this plugin is, and
     * the author ships them deliberately (a non-commercial fan work; the card's own notice covers
     * attribution). `normalizeLook` still coerces them to strict booleans.
     * @returns {object} a full, clamped look.
     */
    function presetLook() {
      return normalizeLook(PRESET && PRESET.look ? PRESET.look : null);
    }

    /** Portrait index shipped with the preset (0 when absent or out of range). */
    function presetFace() {
      const index = Number(PRESET && PRESET.face);
      return Number.isInteger(index) && index >= 0 && index < FACE_LIST.length ? index : 0;
    }

    function loadLook() {
      try {
        const raw = readStoredLook();
        if (!raw) return presetLook();
        return normalizeLook(JSON.parse(raw));
      } catch (error) {
        return presetLook();
      }
    }

    function saveLook(next) {
      try {
        window.localStorage.setItem(LOOK_KEY, JSON.stringify(next));
      } catch (error) {
        /* a page without Web Storage keeps the value for this session only */
      }
    }

    /**
     * Where the preset file lives, for the settings page note.
     * @returns {Promise<string>} absolute path, or '' when the host half has no route.
     */
    function fetchPresetInfo() {
      if (typeof fetch !== 'function') return Promise.resolve('');
      return fetch(PREF_ROUTE, { cache: 'no-store' })
        .then(function (response) {
          return response.ok ? response.json() : null;
        })
        .then(function (json) {
          return json && typeof json.path === 'string' ? json.path : '';
        })
        .catch(function () {
          return '';
        });
    }

    /**
     * Author tool: re-record `assets/preset.json` from the running app.
     *
     * Only meaningful in a development checkout — a published plugin lives in a read-only package,
     * where the host route answers 500 and the settings note says so.
     * @returns {Promise<{ok: boolean, path?: string, error?: string}>} host reply or local failure.
     */
    function savePreset() {
      if (typeof fetch !== 'function') return Promise.resolve({ ok: false, error: 'fetch unavailable' });
      return fetch(PREF_ROUTE, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ version: 1, look: lookState, face: loadFaceIndex() }),
      })
        .then(function (response) {
          return response.json();
        })
        .catch(function (error) {
          return { ok: false, error: String(error && error.message ? error.message : error) };
        });
    }

    /** Re-stack the token layer for the chosen surface strength. */
    function applySurface(percent) {
      if (!themeSeat || typeof themeSeat.overrideTokens !== 'function') {
        lastThemeError = themeSeat ? 'theme service has no overrideTokens' : 'theme service unavailable';
        return;
      }
      try {
        surfaceOff = themeSeat.overrideTokens(SOURCE, buildTokens(percent));
        lastThemeError = null;
      } catch (error) {
        lastThemeError = String(error && error.message ? error.message : error);
        console.error('[lucia-theme] token override failed', error);
      }
      /* Best effort: an unknown token name here must not cost us the base layer above. */
      try {
        extraOff = themeSeat.overrideTokens(SOURCE + '/surfaces', EXTRA_TOKENS);
      } catch (error) {
        extraOff = null;
        console.error('[lucia-theme] surface token override rejected', error);
      }
    }

    /** Push video strength and scrim onto the mounted backdrop, if it is there. */
    function applyBackdropLook(look) {
      if (typeof document === 'undefined') return;
      const wrap = document.getElementById('luc-backdrop');
      if (!wrap) return;
      const video = wrap.querySelector('video');
      if (video) {
        video.style.opacity = String(look.video / 100);
        const sceneIndex = Math.max(1, Math.min(SCENE_LIST.length, Number(look.scene) || 1));
        video.style.objectPosition = (SCENE_LIST[sceneIndex - 1] || {}).position || '50% 50%';
        /* Swap the clip only when the scene actually changed; a same-src assignment reloads it. */
        const next = sceneSrc(look.scene);
        if (video.getAttribute('src') !== next) {
          video.setAttribute('src', next);
          video.load();
          try {
            const playing = video.play();
            if (playing && playing.catch) playing.catch(function () {});
          } catch (error) {
            /* autoplay guards are handled by the play() callers */
          }
        }
      }
      const veil = wrap.querySelector('.luc-veil');
      if (veil) veil.style.background = 'rgba(4,7,13,' + (look.veil / 100).toFixed(3) + ')';
    }

    /**
     * Type one line into the plate, character by character.
     *
     * A new call cancels the previous run (`typeToken` guards the stale interval), so a phase
     * switch mid-sentence does not interleave two lines.
     */
    function setStatus(text) {
      if (typeof document === 'undefined') return;
      const plate = document.querySelector('#luc-frame .luc-status span');
      if (!plate) return;
      /* A line is either plain text or `[text, tone]` segments (see `lineSegments`). */
      const segments = lineSegments(text);
      const length = segments.reduce(function (sum, segment) {
        return sum + segment.text.length;
      }, 0);
      if (typeTimer) {
        clearInterval(typeTimer);
        typeTimer = 0;
      }
      typeToken += 1;
      const token = typeToken;
      plate.textContent = '';
      plate.classList.add('is-typing');
      if (length === 0) {
        plate.classList.remove('is-typing');
        return;
      }
      let shown = 0;
      typeTimer = setInterval(function () {
        if (token !== typeToken) return;
        shown += 1;
        paintSegments(plate, segments, shown);
        if (shown >= length) {
          clearInterval(typeTimer);
          typeTimer = 0;
          plate.classList.remove('is-typing');
        }
      }, TYPE_MS);
    }

    /**
     * Normalise one status entry into `{ text, tone }` segments.
     *
     * Accepted shapes: a plain string; an array of parts, where each part is either a string or a
     * `[text, tone]` pair. Everything else yields no segments (the plate simply stays empty).
     * @param {unknown} entry one entry from a phase's line list, or the pinned settings line.
     * @returns {Array<{text: string, tone: string}>}
     */
    function lineSegments(entry) {
      if (typeof entry === 'string') return [{ text: entry, tone: '' }];
      if (!Array.isArray(entry)) return [];
      const out = [];
      for (const part of entry) {
        if (typeof part === 'string') {
          out.push({ text: part, tone: '' });
        } else if (Array.isArray(part) && typeof part[0] === 'string') {
          out.push({ text: part[0], tone: typeof part[1] === 'string' ? part[1] : '' });
        }
      }
      return out;
    }

    /**
     * Paint the first `limit` characters of the segments into the plate, keeping each tone in its
     * own span. Text nodes are used throughout, so a line can never inject markup.
     * @param {HTMLElement} plate the inner span of the status plate.
     * @param {Array<{text: string, tone: string}>} segments normalised line.
     * @param {number} limit characters to show (typewriter cursor position).
     */
    function paintSegments(plate, segments, limit) {
      plate.textContent = '';
      let left = limit;
      for (const segment of segments) {
        if (left <= 0) break;
        const visible = segment.text.slice(0, left);
        left -= visible.length;
        if (segment.tone) {
          const span = document.createElement('span');
          span.className = 'luc-tone-' + segment.tone;
          span.textContent = visible;
          plate.appendChild(span);
        } else {
          plate.appendChild(document.createTextNode(visible));
        }
      }
    }

    /** A settings override pins the plate; otherwise it drops back to the idle rotation. */
    function refreshStatus(look) {
      const custom = clampStatus(look.status);
      if (custom !== '') {
        setStatus(custom);
        return;
      }
      paintPhaseColor();
      setStatus(pickLine(phaseName));
    }

    /** Tint the plate's text for the current phase (idle lavender / work blue / approval amber / error red). */
    function paintPhaseColor() {
      if (typeof document === 'undefined') return;
      const span = document.querySelector('#luc-frame .luc-status span');
      const table = PHASES_LUCIA;
      const conf = table[phaseName];
      if (span && conf) span.style.color = conf.color;
    }

    function restartPhaseTimer() {
      if (phaseTimer) clearInterval(phaseTimer);
      const conf = PHASES_LUCIA[phaseName];
      if (!conf) return;
      phaseTimer = setInterval(function () {
        if (clampStatus(lookState.status) !== '') return;
        setStatus(pickLine(phaseName));
      }, conf.interval);
    }

    /** Switch agent state: repaint the colour, show a fresh line, and re-arm the rotation timer. */
    function setPhase(name) {
      if (!PHASES_LUCIA[name]) return;
      const changed = name !== phaseName;
      phaseName = name;
      paintPhaseColor();
      if (clampStatus(lookState.status) === '' && changed) setStatus(pickLine(name));
      restartPhaseTimer();
    }

    function stopPhaseTimer() {
      if (phaseTimer) clearInterval(phaseTimer);
      phaseTimer = 0;
    }

    /** Session hooks report here; precedence is error > approval > working > idle. */
    function reportSessionState(state) {
      const next = state.error ? 'error' : state.pending ? 'approval' : state.running ? 'working' : 'idle';
      setPhase(next);
    }

    /**
     * Turn the whole window chrome on or off at runtime. Off drops the overlay and the backdrop and
     * restores the stock look — the escape hatch for surfaces a native WebContentsView covers.
     */
    let remountOverlay = null;

    function applyFrame(on) {
      if (typeof document === 'undefined') return;
      const root = document.documentElement;
      if (!root) return;
      if (!on) {
        root.classList.remove('luc-frame-on');
        const frameEl = document.getElementById('luc-frame');
        if (frameEl) frameEl.remove();
        const backdropEl = document.getElementById('luc-backdrop');
        if (backdropEl) backdropEl.remove();
        return;
      }
      root.classList.add('luc-frame-on');
      if (typeof remountOverlay === 'function') remountOverlay();
    }

    function applyLook(look) {
      applySurface(look.surface);
      applyFrame(look.frame !== false);
      applyBackdropLook(look);
      refreshStatus(look);
      syncPersona(look);
      notifyLook(look);
    }

    /* ---- persona: toggled from the dock card and from Settings; the card itself is host-side ---- */
    /* Any component that shows the switch state subscribes here; `applyLook` is the single fan-out. */
    const lookSubscribers = new Set();
    function notifyLook(look) {
      lookSubscribers.forEach(function (listener) {
        try {
          listener(look);
        } catch (error) {
          /* one broken listener must not stop the rest */
        }
      });
    }

    /*
     * The title-bar dial key is plain DOM, not React, so it keeps itself in sync through this one
     * subscription: whichever control flips the switch, the key's colour and label follow.
     */
    lookSubscribers.add(function (look) {
      const key = document.querySelector('#luc-frame .luc-dial-key');
      if (!key) return;
      const on = look.persona === true;
      key.classList.toggle('is-on', on);
      key.textContent = on ? '正在与露西亚共鸣' : dialVerb();
      key.title = on ? '正在与露西亚共鸣（点击结束）' : (dialVerb() + '（开启角色扮演）');
    });
    /**
     * Mirror the two switches onto the host, which persists them and contributes the card to the
     * system prompt for every session. Failures are logged only: a theme must never break the app
     * over an optional feature.
     */
    function syncPersona(look) {
      if (typeof fetch !== 'function') return;
      const payload = { enabled: look.persona === true, workRoleplay: look.personaWork === true };
      fetch('/lucia-theme/persona', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
        .then(function (response) {
          return response.ok ? response.json() : null;
        })
        .then(function (json) {
          if (json && json.ok === false) console.warn('[lucia-theme] persona:', json.error);
        })
        .catch(function () {
          /* host half missing (older build) — the switch simply does nothing */
        });
    }

    /** Called by the dock card's dial key and by the settings checkbox. */
    function enablePersona() {
      const next = Object.assign({}, lookState, { persona: true });
      lookState = next;
      try {
        saveLook(next);
      } catch (error) {
        /* storage may be unavailable; the host copy still has to go out */
      }
      /* The host write is the part that makes the card real — never let a UI hiccup skip it. */
      let painted = false;
      try {
        applyLook(next);
        painted = true;
      } catch (error) {
        console.warn('[lucia-theme] persona UI update failed:', error);
      }
      if (!painted) {
        try {
          syncPersona(next);
        } catch (error) {
          /* nothing left to try */
        }
      }
      try {
        setStatus('正在与露西亚共鸣。');
      } catch (error) {
        /* the plate may not be mounted yet */
      }
    }

    /** Turn the card off from the dock button (the Settings checkbox calls the same state path). */
    function disablePersona() {
      const next = Object.assign({}, lookState, { persona: false });
      lookState = next;
      try {
        saveLook(next);
      } catch (error) {
        /* storage is optional */
      }
      try {
        applyLook(next);
      } catch (error) {
        try {
          syncPersona(next);
        } catch (ignored) {
          /* nothing left to try */
        }
      }
      try {
        setStatus('共鸣已结束。');
      } catch (error) {
        /* the plate may not be mounted */
      }
    }

    /** The dock card's dial key: one click connects, another hangs up. */
    function togglePersona() {
      if (lookState.persona === true) disablePersona();
      else enablePersona();
    }

    const CSS = [
      /*
       * One row: calendar tile, the XP card, monitor tile. The middle card keeps the centre only
       * because both side tiles are the same width; `.luc-pan-ghost` holds the right seat until the
       * monitor ships.
       */
      '.luc-dock{display:flex;justify-content:center;align-items:flex-end;gap:14px;',
      '  padding:6px 0 4px;pointer-events:none}',
      /* Too narrow to hold three tiles: drop the sides instead of squeezing the card. */
      '.luc-dock.is-tight .luc-pan{display:none}',
      /* Hide the shipped stat pills and context ring that would sit beside this window. */
      '[data-composer-dock] [data-composer-stat]{display:none!important}',
      '[data-composer-dock] > span{display:none!important}',
      /* ---- window chrome: flat pixel window ---- */
      '.luc-win{',
      '  width:424px;max-width:100%;position:relative;overflow:hidden;box-sizing:border-box;',
      /* 2px light frame with a hard 1px dark outline — no radii, no gradients. */
      '  border:2px solid #e0e0e0;border-radius:0;background:#cfcfcf;',
      '  box-shadow:0 0 0 1px #2b2b2b,0 7px 16px -10px #000000d0;',
      '  font-family:Tahoma,"MS Sans Serif","SimSun",sans-serif;color:#1a1a1a;',
      '}',
      '.luc-bar{display:flex;align-items:center;gap:6px;height:28px;padding:0 3px 0 6px;',
      '  background:linear-gradient(90deg,#f6b6d4,#c9a6f0 52%,#8fdcf0);',
      '  border-bottom:1px solid rgba(255,255,255,.7);',
      '  box-shadow:inset 0 1px 0 rgba(255,255,255,.85),inset 0 -1px 0 rgba(120,90,150,.22)}',
      '.luc-ico{width:18px;height:18px;flex:0 0 18px;border:1px solid #141414;border-radius:0;',
      '  box-shadow:inset 1px 1px 0 #ffffff}',
      '.luc-ico img{width:100%;height:100%;object-fit:cover;display:block}',
      '.luc-title{font-family:"LuciaPixel","Zpix","SimSun",monospace;font-size:14px;font-weight:400;',
      '  color:#3a1f33;letter-spacing:.04em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
      /* Title-bar buttons: white pixel squares with black glyphs, exactly like the reference. */
      '.luc-btns{margin-left:auto;display:flex;gap:3px}',
      '.luc-btns span{width:16px;height:14px;display:flex;align-items:center;justify-content:center;',
      '  border:1px solid #141414;border-radius:0;background:#f2f2f2;color:#141414;',
      '  box-shadow:inset 1px 1px 0 #ffffff,inset -1px -1px 0 #b3b3b3;',
      '  font:10px/1 Tahoma,sans-serif}',
      '.luc-btns span.luc-x{background:#f2f2f2;color:#141414}',
      /* ---- body ---- */
      '.luc-body{display:flex;gap:12px;padding:11px 12px 12px}',
      '.luc-well{position:relative;width:106px;height:106px;flex:0 0 106px;overflow:hidden;',
      '  background:#fff;border:1px solid #8a8a8a;border-right-color:#f4f4f4;',
      '  border-bottom-color:#f4f4f4;box-shadow:inset 1px 1px 0 #6f6f6f;',
      /* The dock layer is click-through for the composer; this square is the one input seat. */
      '  pointer-events:auto;cursor:pointer;-webkit-user-select:none;user-select:none}',
      '.luc-well:focus-visible{outline:2px solid #2b8bff;outline-offset:-2px}',
      '.luc-fallback{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;',
      '  font-family:"SimSun",serif;font-size:30px;color:#2b6fd0;opacity:.3}',
      '.luc-shot{position:relative;width:100%;height:100%;object-fit:cover;display:block;',
      '  filter:saturate(.97) contrast(1.03)}',
      '.luc-scan{position:absolute;inset:0;pointer-events:none;',
      '  background:repeating-linear-gradient(to bottom,#0b1a3a10 0 1px,transparent 1px 3px),',
      '    radial-gradient(120% 80% at 50% 0%,#4ff0ff14,transparent 62%)}',
      /*
       * Portrait switch: an "electromagnetic interference" burst. Three layers do the work —
       * the image tears side to side with contrast/bloom flicker, a vertical static band sweeps
       * across, and two rings expand from the click point. The artwork itself is swapped after
       * 150ms, right where the burst is brightest, so the change is hidden inside the noise.
       */
      '.luc-emi{position:absolute;inset:0;pointer-events:none;z-index:3;opacity:0;',
      '  mix-blend-mode:screen}',
      '.luc-well.is-emi .luc-emi{opacity:1}',
      '.luc-emi::before{content:"";position:absolute;inset:-25% -12%;opacity:0;',
      '  background:repeating-linear-gradient(90deg,rgba(150,232,255,.55) 0 1px,rgba(150,232,255,0) 1px 5px)}',
      '.luc-well.is-emi .luc-emi::before{animation:luc-emi-noise .46s steps(3) 1 both}',
      '.luc-well.is-emi .luc-shot{animation:luc-emi-shift .46s steps(1) 1 both}',
      '.luc-ripple{position:absolute;width:26px;height:26px;margin:-13px 0 0 -13px;border-radius:50%;',
      '  border:2px solid rgba(132,228,255,.9);',
      '  box-shadow:0 0 10px rgba(126,222,255,.7),inset 0 0 8px rgba(126,222,255,.4);',
      '  opacity:0;transform:scale(.1);pointer-events:none;z-index:4}',
      '.luc-well.is-emi .luc-ripple{animation:luc-ripple .5s cubic-bezier(.2,.72,.28,1) 1 both}',
      '.luc-well.is-emi .luc-ripple-b{animation-delay:.12s}',
      '@keyframes luc-emi-shift{',
      '  0%{transform:translate3d(0,0,0);filter:saturate(.97) contrast(1.03)}',
      '  9%{transform:translate3d(-5px,0,0) skewX(-3deg);',
      '    filter:contrast(1.9) brightness(1.45) hue-rotate(-14deg)}',
      '  20%{transform:translate3d(6px,-2px,0);filter:contrast(.6) brightness(.62) saturate(2)}',
      '  31%{transform:translate3d(-7px,1px,0) skewX(2deg);',
      '    filter:contrast(2.4) brightness(1.2) hue-rotate(22deg)}',
      '  43%{transform:translate3d(4px,2px,0);filter:contrast(1.1) brightness(.9)}',
      '  56%{transform:translate3d(-3px,-1px,0) skewX(-1deg);filter:contrast(1.8) brightness(1.3)}',
      '  70%{transform:translate3d(2px,0,0);filter:contrast(.9) brightness(.95)}',
      '  85%{transform:translate3d(-1px,0,0);filter:contrast(1.05)}',
      '  100%{transform:none;filter:saturate(.97) contrast(1.03)}}',
      '@keyframes luc-emi-noise{',
      '  0%{opacity:0;transform:translate3d(0,0,0)}',
      '  8%{opacity:.85;transform:translate3d(-8%,0,0)}',
      '  22%{opacity:.2;transform:translate3d(6%,1px,0)}',
      '  40%{opacity:.75;transform:translate3d(-3%,-1px,0)}',
      '  58%{opacity:.15;transform:translate3d(5%,0,0)}',
      '  74%{opacity:.5;transform:translate3d(-2%,0,0)}',
      '  100%{opacity:0;transform:translate3d(0,0,0)}}',
      '@keyframes luc-ripple{',
      '  0%{opacity:0;transform:scale(.12)}',
      '  10%{opacity:.95;transform:scale(.3)}',
      '  55%{opacity:.45;transform:scale(1.7)}',
      '  100%{opacity:0;transform:scale(2.8)}}',
      /* ---- text column ---- */
      '.luc-meta{display:flex;flex-direction:column;justify-content:center;gap:6px;min-width:0;flex:1 1 auto}',
      '.luc-name{display:flex;align-items:center;gap:7px;font-size:19px;font-weight:700;line-height:1.15;',
      '  color:#141414;letter-spacing:.04em;font-family:"SimSun",Tahoma,sans-serif;white-space:nowrap}',
      '.luc-led{width:8px;height:8px;flex:0 0 8px;border:1px solid #1d5c1a;border-radius:1px;',
      '  background:radial-gradient(circle at 35% 30%,#c8ff9e,#39a832 60%,#1d7a18);',
      '  animation:luc-led 2.6s steps(1) infinite}',
      /* Called away / offline: steady red. Working: blue, blinking faster. */
      '.luc-led.is-offline{border-color:#7a1f0c;animation:none;',
      '  background:radial-gradient(circle at 35% 30%,#ffb3a0,#e5543a 60%,#8f2410)}',
      '.luc-led.is-busy{border-color:#16408f;animation-duration:1.1s;',
      '  background:radial-gradient(circle at 35% 30%,#bfe0ff,#3b8ef0 60%,#1a52b8)}',
      '.luc-id{font-size:12.5px;font-weight:600;letter-spacing:.02em;color:#4f4f4f;',
      '  font-family:"Microsoft YaHei","MS YaHei",Tahoma,sans-serif}',
      '.luc-stats{display:flex;align-items:baseline;gap:6px;font-size:12px;font-weight:600;color:#245a8c;',
      '  white-space:nowrap;font-variant-numeric:tabular-nums;letter-spacing:.02em}',
      '.luc-stats b{font-weight:700;color:#123049}',
      '.luc-sep{color:#8a8a7a}',
      /*
       * Dial key. Fits the XP card: grey raised face, pressed state moves down a pixel. Green when
       * the line is up, so the switch state is readable without opening Settings.
       */
      '.luc-dial{margin-top:6px;padding:3px 8px 4px;font:600 11.5px/1.35 "Microsoft YaHei",Tahoma,sans-serif;',
      '  color:#3a3a3a;cursor:pointer;background:linear-gradient(180deg,#fbfbf4,#e6e4d4);',
      /* The dock is click-through so the chat area stays usable; this key opts back in. */
      '  pointer-events:auto;-webkit-user-select:none;user-select:none;',
      '  border:1px solid #8a8a8a;border-right-color:#f4f4f4;border-bottom-color:#f4f4f4;',
      '  box-shadow:inset 0 0 0 1px #fff,1px 1px 0 #6f6f6f;border-radius:2px;letter-spacing:.02em}',
      '.luc-dial:hover{background:linear-gradient(180deg,#fff,#eeecdd)}',
      '.luc-dial:active{border-color:#6f6f6f;border-right-color:#d8d6c8;border-bottom-color:#d8d6c8;',
      '  box-shadow:inset 1px 1px 0 #9a9a8a;transform:translateY(1px)}',
      '.luc-dial.is-on{color:#12430f;background:linear-gradient(180deg,#d9f7cf,#a8e79a);',
      '  border-color:#3f8a2e;border-right-color:#d6f0cd;border-bottom-color:#d6f0cd}',
      '.luc-dial:focus-visible{outline:2px solid #2456d6;outline-offset:1px}',
      /* ---- XP progress well ---- */
      '.luc-ctx{display:flex;align-items:center;gap:6px;font-size:11px;font-weight:600;color:#44443a}',
      '.luc-track{position:relative;display:flex;align-items:center;gap:1px;flex:1 1 auto;height:12px;',
      '  padding:1px;overflow:hidden;background:#fff;border:1px solid #8a8a8a;',
      '  border-right-color:#f4f4f4;border-bottom-color:#f4f4f4;box-shadow:inset 1px 1px 0 #6f6f6f}',
      '.luc-track i{flex:1 1 0;height:7px;background:#f2f0e4;box-shadow:inset 0 0 0 1px #ffffff66}',
      '.luc-track i.on{background:linear-gradient(180deg,#9ff58f,#4fc63f 55%,#2f9c22);',
      '  box-shadow:inset 0 0 0 1px #ffffff55}',
      '.luc-pct{font-variant-numeric:tabular-nums;color:#174a78;font-weight:700;min-width:30px;',
      '  text-align:right;font-size:12px}',
      /* ---- side tiles: same Luna language, one step smaller ---- */
      '.luc-pan{width:214px;flex:0 0 214px;position:relative;overflow:hidden;box-sizing:border-box;',
      /* Height is measured from the XP card and injected as a custom property, so all three
         tiles close on the same line no matter what the card's content does. */
      '  height:var(--luc-tile-h,auto);display:flex;flex-direction:column;',
      '  border:2px solid #e0e0e0;border-radius:0;background:#cfcfcf;',
      '  box-shadow:0 0 0 1px #2b2b2b,0 6px 14px -10px #000000cc;',
      /* YaHei over Tahoma: the tile text is 9-11px, and SimSun/Tahoma read too thin there. */
      '  font-family:"Microsoft YaHei","MS YaHei",Tahoma,sans-serif;color:#16160f}',
      '.luc-pan-bar{display:flex;align-items:center;gap:6px;height:23px;padding:0 3px 0 6px;',
      '  background:linear-gradient(90deg,#f6b6d4,#c9a6f0 52%,#8fdcf0);',
      '  border-bottom:1px solid rgba(255,255,255,.7);',
      '  box-shadow:inset 0 1px 0 rgba(255,255,255,.85),inset 0 -1px 0 rgba(120,90,150,.22);',
      '  font-family:"LuciaPixel","Zpix","SimSun",monospace;font-size:14px;font-weight:400;',
      '  color:#3a1f33;letter-spacing:.04em}',
      '.luc-pan-bar .luc-btns span{width:13px;height:12px;font-size:9px;gap:2px}',
      '.luc-pan-bar .luc-btns{gap:2px}',
      '.luc-pan-dot{width:6px;height:6px;flex:0 0 6px;border-radius:50%;',
      '  background:radial-gradient(circle at 35% 30%,#c8ff9e,#39a832 65%,#1d7a18);',
      '  box-shadow:0 0 0 1px #1d5c1a}',
      '.luc-pan-body{padding:7px 8px 8px;display:flex;flex-direction:column;gap:6px;flex:1;min-height:0}',
      '.luc-cal-head{display:flex;align-items:flex-end;gap:7px}',
      '.luc-clock{font:700 38px/1 "JetBrains Mono","Cascadia Code",Consolas,monospace;text-align:center;letter-spacing:.08em;margin:8px 0 3px;',
      '  background:linear-gradient(135deg,#EAA1B8 0%,#c9a6f0 46%,#65E4E8 100%);-webkit-background-clip:text;background-clip:text;',
      '  color:transparent;-webkit-text-fill-color:transparent;filter:drop-shadow(0 0 9px rgba(234,161,184,.45))}',
      '.luc-clock-date{font-size:10.5px;color:rgba(58,31,51,.55);text-align:center;letter-spacing:.07em}',
      '.luc-daybar{position:relative;height:5px;margin:9px 12px 0;border-radius:999px;background:rgba(58,31,51,.1);overflow:hidden}',
      '.luc-daybar i{display:block;height:100%;border-radius:999px;background:linear-gradient(90deg,#65E4E8,#c9a6f0 55%,#EAA1B8);box-shadow:0 0 8px rgba(101,228,232,.75)}',
      '.luc-pan:not(.is-mon) .luc-wx{justify-content:center;gap:8px}',
      '.luc-pan:not(.is-mon) .luc-wx-temp{font:700 23px/1 "JetBrains Mono",Consolas,monospace !important}',
      '.luc-cal-day{font:700 30px/.85 "SimSun",serif;color:#0b3f8f;letter-spacing:-.02em}',
      '.luc-cal-meta{display:flex;flex-direction:column;gap:1px;padding-bottom:2px}',
      '.luc-cal-meta b{font-size:11px;font-weight:700;color:#23231d}',
      '.luc-cal-meta i{font-size:10.5px;font-style:normal;font-weight:600;color:#5a5a4c}',
      '.luc-cal-grid{display:grid;grid-template-columns:repeat(7,1fr);text-align:center;',
      '  border-top:1px solid #c4c4c4;padding-top:4px;row-gap:1px}',
      /*
       * The tile is pinned to the XP card's height, so a 6-row month does not fit any more: the
       * grid scrolls inside its own hairline scrollbar while the date header and the weather
       * strip stay put.
       */
      '.luc-cal-scroll{flex:1;min-height:0;overflow-x:hidden;overflow-y:auto;',
      '  scrollbar-width:thin;scrollbar-color:#5f9fe8 #d0d0d0}',
      '.luc-cal-scroll::-webkit-scrollbar{width:6px}',
      '.luc-cal-scroll::-webkit-scrollbar-track{background:#d0d0d0;border-left:1px solid #bdbdbd}',
      '.luc-cal-scroll::-webkit-scrollbar-thumb{',
      '  background:linear-gradient(180deg,#a8cdf6,#5f9fe8 55%,#2f6fbd);',
      '  border:1px solid #2a62a8}',
      '.luc-cal-scroll::-webkit-scrollbar-thumb:hover{background:linear-gradient(180deg,#c0dcfa,#6ea9ec 55%,#3a7ccb)}',
      '.luc-cal-grid b{font-weight:700;font-size:9.5px;color:#6e6e5c;padding:1px 0}',
      '.luc-cal-grid i{font-style:normal;font-weight:600;font-size:10px;color:#1f1f18;',
      '  padding:1px 0;border-radius:2px}',
      '.luc-cal-grid i.out{color:#a5a294;font-weight:400}',
      '.luc-cal-grid i.now{background:linear-gradient(180deg,#3c9bff,#0d6ff0);color:#fff;font-weight:700}',
      '.luc-wx{display:flex;align-items:center;gap:7px;padding-top:5px;border-top:1px solid #c4c4c4;',
      '  margin-top:auto}',
      '.luc-wx-ico{width:20px;text-align:center;font:16px/1 "Segoe UI Symbol","Segoe UI",sans-serif;',
      '  color:#2b6fd0}',
      '.luc-wx-temp{font-size:18px;font-weight:700;color:#0b3f8f;font-variant-numeric:tabular-nums}',
      '.luc-wx-txt{display:flex;flex-direction:column;gap:1px;min-width:0}',
      '.luc-wx-txt b{font-size:10.5px;font-weight:600;color:#33332b;white-space:nowrap;',
      '  overflow:hidden;text-overflow:ellipsis}',
      '.luc-wx-txt i{font-size:10px;font-style:normal;font-weight:600;color:#66665a;letter-spacing:.04em}',
      /* ---- right tile: system monitor ---- */
      '.luc-pan.is-mon .luc-pan-body{flex:1;justify-content:space-between;min-height:0}',
      /* Rows share the stretched height; the footer stays on the bottom edge. */
      '.luc-pan.is-mon .luc-mon{flex:1;justify-content:space-around}',
      '.luc-pan-tag{margin-left:6px;font-size:9px;font-weight:400;opacity:.85;letter-spacing:0;',
      '  font-family:Tahoma,sans-serif}',
      '.luc-mon{display:flex;flex-direction:column;gap:8px}',
      '.luc-mon-row{display:grid;grid-template-columns:32px 1fr 50px;align-items:center;gap:6px}',
      '.luc-mon-lbl{font-size:12px;font-weight:700;letter-spacing:.02em;color:#3a3a2f}',
      /*
       * Windows XP progress sprite, pixel-border style: four separate 2px black bars with the
       * corners left open (top/bottom bars inset sideways, side bars inset vertically), a white
       * trough, and the fill floating 2px inside it — no leading cap.
       */
      '.luc-mon-bar{position:relative;height:17px;background:',
      '  linear-gradient(#000,#000) 2px 0 / calc(100% - 4px) 2px no-repeat,',
      '  linear-gradient(#000,#000) 2px 100% / calc(100% - 4px) 2px no-repeat,',
      '  linear-gradient(#000,#000) 0 2px / 2px calc(100% - 4px) no-repeat,',
      '  linear-gradient(#000,#000) 100% 2px / 2px calc(100% - 4px) no-repeat,',
      '  #fff}',
      '.luc-mon-fill{position:absolute;left:4px;top:4px;bottom:4px;max-width:calc(100% - 8px);',
      '  background:linear-gradient(180deg,#d9edfe 0%,#d9edfe 22%,#8ec2f7 22%,#5f9fe8 76%,',
      '    #2f6fbd 76%,#2a62a8 100%);',
      '  transition:width .5s linear}',
      '.luc-mon-fill.warn{background:linear-gradient(180deg,#fff3cf 0%,#fff3cf 22%,#f7d169 22%,',
      '  #e9b23a 76%,#b9801c 76%,#a06c12 100%)}',
      '.luc-mon-fill.hot{background:linear-gradient(180deg,#ffded5 0%,#ffded5 22%,#f79a7e 22%,',
      '  #e5543a 76%,#b02f18 76%,#8f2410 100%)}',
      '.luc-mon-val{font-size:12px;text-align:right;color:#123f68;font-weight:700;',
      '  font-variant-numeric:tabular-nums}',
      '.luc-mon-foot{display:flex;justify-content:space-between;gap:6px;font-size:11px;',
      '  font-weight:600;color:#57574b;border-top:1px solid #c4c4c4;padding-top:4px;',
      '  font-variant-numeric:tabular-nums}',
      /* ---- sidebar mark: an XP shortcut icon ---- */
      '.luc-mark{position:relative;display:inline-flex;flex:0 0 auto;',
      '  border:1px solid #0831d9;border-radius:3px;background:#fff;overflow:hidden;',
      '  box-shadow:inset 0 1px 0 #ffffff,0 0 0 1px #ffffff40,0 1px 2px #00000040;vertical-align:middle}',
      '.luc-mark-img{width:100%;height:100%;object-fit:cover;display:block}',
      '.luc-mark-led{position:absolute;right:1px;bottom:1px;width:5px;height:5px;border-radius:50%;',
      '  border:1px solid #1d5c1a;background:radial-gradient(circle at 35% 30%,#c8ff9e,#39a832 65%,#1d7a18)}',
      '@keyframes luc-led{0%,80%{opacity:1}81%,100%{opacity:.45}}',
      /* ---- settings page ---- */
      '.luc-set{display:flex;flex-direction:column;gap:10px;padding:2px;',
      '  font-family:"Microsoft YaHei","MS YaHei","PingFang SC",Tahoma,sans-serif;',
      '  color:var(--dsw-alias-label-primary)}',
      /* One face across the whole section, including controls that set their own font. */
      '.luc-set, .luc-set *{font-family:"Microsoft YaHei","MS YaHei","PingFang SC",Tahoma,sans-serif}',
      '.luc-set-sub{font-size:12px;line-height:1.6;color:var(--dsw-alias-label-secondary);margin:0 0 4px}',
      /* Amber caveat line: the persona only reaches the workspace that owns this package. */
      '.luc-set-note{font-size:12px;line-height:1.6;margin:0 0 4px;padding:8px 10px;border-radius:6px;',
      '  background:rgba(255,193,7,.13);border:1px solid rgba(255,193,7,.42);',
      '  color:var(--dsw-alias-state-warn-primary)}',
      '.luc-set-note code{font-family:"Consolas","Menlo",monospace;font-size:11.5px;',
      '  word-break:break-all;color:inherit}',
      '.luc-set-row{display:flex;align-items:center;gap:12px;padding:10px 0;',
      '  border-top:1px solid var(--dsw-alias-border-l1)}',
      '.luc-set-name{flex:0 0 128px;font-size:13px}',
      '.luc-set-range{flex:1 1 auto;min-width:110px;accent-color:var(--dsw-alias-brand-primary)}',
      '.luc-set-val{flex:0 0 50px;text-align:right;font-size:12px;font-variant-numeric:tabular-nums;',
      '  color:var(--dsw-alias-label-secondary)}',
      '.luc-set-actions{display:flex;align-items:center;gap:10px;padding-top:4px}',      '.luc-set-btn{font:inherit;font-size:12px;padding:4px 10px;border-radius:6px;cursor:pointer;',
      '  color:var(--dsw-alias-label-primary);background:var(--dsw-alias-bg-layer-2);',
      '  border:1px solid var(--dsw-alias-border-l2)}',
      '.luc-set-btn:hover{background:var(--dsw-alias-bg-layer-1)}',
      '.luc-set-seg{display:flex;gap:6px;flex:1 1 auto}',
      '.luc-set-seg-btn{font:12px/1 "LuciaPixel","SimSun",Tahoma,sans-serif;padding:6px 12px;',
      '  border-radius:5px;cursor:pointer;color:var(--dsw-alias-label-secondary);',
      '  background:var(--dsw-alias-bg-layer-2);border:1px solid var(--dsw-alias-border-l2)}',
      '.luc-set-seg-btn:hover{background:var(--dsw-alias-bg-layer-1)}',
      '.luc-set-seg-btn.is-on{color:#fff;border-color:#5b4d95;',
      '  background:linear-gradient(180deg,#a99ad8,#7d6bb8)}',
      /*
       * Settings dialog: only its own surface is made opaque, in the theme's own colour. Text and
       * controls keep their native colours, so nothing goes unreadable in either colour scheme.
       * The class is attached synchronously by a MutationObserver, before the panel is painted.
       */
      /*
       * Windows-XP skin for the settings dialog, replacing the old white panel with the purple
       * rings. The shell (ui-settings-general, `AnXs9G_*`) lays out a 800px grid: the title cell
       * («设置») and the header cell (打开配置文件 / close) share the top row, so giving both the
       * same gradient turns them into one continuous XP title bar; below it sit the nav list and the
       * content pane. Radii come from the host's tokens, so they are neutralised per dialog instead
       * of per class.
       */
      '.luc-panel-skin{background:#ece9d8 !important;border-radius:0 !important;',
      '  box-shadow:0 10px 30px rgba(0,0,0,.45),inset 0 0 0 1px #0054e3 !important}',
      'body[data-ds-dark-theme] .luc-panel-skin{background:#ece9d8 !important}',
      /* The purple window frame steps aside while the dialog is open. */
      'html:has(.luc-panel-skin) #luc-frame{display:none !important}',
      '.AnXs9G_panel,.luc-panel-skin{--dsw-radius-sm:2px;--dsw-radius-md:2px;--dsw-radius-lg:2px;',
      '  --dsw-radius-xl:2px;--dsw-radius-panel:0px}',
      /*
       * XP surfaces are light in both schemes, so the *text* tokens have to be pinned here too.
       * Without this the dark theme kept handing out its pale `label-*` values, which vanished into
       * the grey sheet (section titles, descriptions, row labels). The shell only uses
       * `label-primary` / `-secondary` / `-tertiary` (checked against ui-settings-general), and the
       * input/menu surfaces get light values so the 字号大小 box and the dropdowns stay readable.
       */
      '.luc-panel-skin,.AnXs9G_panel{--dsw-alias-label-primary:#1a1a1a;',
      '  --dsw-alias-label-secondary:#3a3a3a;--dsw-alias-label-tertiary:#555;',
      '  --dsw-alias-label-caption:#555;--dsw-alias-label-dimmed:#666;',
      '  --dsw-alias-bg-base:#ece9d8;--dsw-alias-bg-layer-1:#fff;--dsw-alias-bg-layer-2:#ece9d8;',
      '  --dsw-alias-bg-layer-3:#fff;--dsw-alias-bg-layer-4:#ece9d8;',
      /* "Module" surfaces: the font-size stepper, the language / preference selectors and the info
       * boxes all paint with this one token, which is dark under the dark theme. Bottom-of-the-list
       * culprit for the black-on-black number box. */
      '  --dsw-alias-bg-module-platform:#fff;',
      /* Remaining surfaces the settings pages paint with (counted across the settings bundles):
       * cards, pressed states, skeletons and the two static neutrals some rows still reference. */
      '  --dsw-alias-settings-card-fill:#fff;--dsw-alias-interactive-bg-active:#cfe0f7;',
      '  --dsw-alias-interactive-bg-hover-solid:#d6e6ff;--dsw-alias-bg-skeleton:#e6e3d8;',
      '  --dsw-static-neutral-bluish-55:#f4f3ef;--dsw-static-neutral-bluish-850:#ece9d8;',
      '  --dsw-alias-markdown-code-block:#f5f4ef;',
      '  --dsw-alias-border-l1:#919b9c;--dsw-alias-border-l2:#919b9c;--dsw-alias-border-l3:#919b9c;',
      '  --dsw-alias-border-l4:#7f9db9;--dsw-alias-interactive-bg-hover:#d6e6ff;',
      '  --dsw-alias-onboarding-card-fill:#fff;',
      '  --dsw-specific-input-major:#fff;--dsw-specific-selector:#fdf0f6;--dsw-specific-menu:#fff;',
      '  color:#1a1a1a}',
      /* Belt and braces for the stepper (a div, not an input) and the dropdown-style selectors. */
      '.AnXs9G_options [class*="_stepper"],.AnXs9G_options [class*="_selector"]{',
      '  background:#fff !important;border:1px solid #7f9db9 !important;border-radius:0 !important}',
      /* One continuous XP title bar across both top cells. */
      '.AnXs9G_navTitle{background:linear-gradient(180deg,#0a63d8 0%,#0a52c8 45%,#083fb0 100%) !important;',
      '  color:#fff !important;padding:6px 10px !important;',
      '  font:700 13px/18px Tahoma,"Microsoft YaHei",sans-serif !important}',
      '.AnXs9G_header{height:auto !important;padding:3px 6px !important;align-items:center !important;',
      '  background:linear-gradient(180deg,#0a63d8 0%,#0a52c8 45%,#083fb0 100%) !important}',
      '.AnXs9G_close{width:21px !important;height:21px !important;border-radius:2px !important;',
      '  color:#fff !important;background:linear-gradient(180deg,#f0a58f 0%,#d8543a 45%,#b8331c 100%) !important;',
      '  box-shadow:inset 1px 1px 0 rgba(255,255,255,.7),inset -1px -1px 0 rgba(0,0,0,.35) !important}',
      '.AnXs9G_close:hover{filter:brightness(1.12)}',
      /* Left pane: an XP list box. */
      '.AnXs9G_nav{background:#ece9d8 !important;padding:8px !important}',
      '.AnXs9G_navList{background:#fff !important;border:1px solid #7f9db9 !important;',
      '  padding:2px !important;gap:0 !important;box-shadow:inset 1px 1px 0 #a9a9a9 !important}',
      '.AnXs9G_navCell{border-radius:0 !important;height:24px !important;font-size:13px !important;',
      '  color:#000 !important;padding:1px 6px !important;line-height:20px !important;',
      '  font-family:Tahoma,"Microsoft YaHei",sans-serif !important}',
      '.AnXs9G_navCell:hover{background:#d6e6ff !important}',
      '.AnXs9G_navCell.AnXs9G_active{background:#316ac5 !important;color:#fff !important}',
      '.AnXs9G_navCell.AnXs9G_active .AnXs9G_navIcon{color:#fff !important}',
      /* Content pane: XP grey sheet, square cards, classic push buttons. */
      '.AnXs9G_options{background:#ece9d8 !important;padding:12px 14px 14px !important}',
      '.AnXs9G_options [class*="card"],.AnXs9G_options [class*="Card"]{background:#ffffff !important;',
      '  border:1px solid #919b9c !important;border-radius:2px !important;box-shadow:none !important}',
      '.AnXs9G_options button,.AnXs9G_header button:not(.AnXs9G_close){',
      '  border:1px solid #003c74 !important;border-radius:3px !important;color:#000 !important;',
      '  background:linear-gradient(180deg,#fdfdfd 0%,#f2f1ec 45%,#eae9e3 46%,#deddd7 100%) !important;',
      '  box-shadow:inset 1px 1px 0 #fff,inset -1px -1px 0 #c9c8c2 !important;',
      '  font:400 12px/16px Tahoma,"Microsoft YaHei",sans-serif !important}',
      '.AnXs9G_options button:hover,.AnXs9G_header button:not(.AnXs9G_close):hover{',
      '  background:linear-gradient(180deg,#fffdf2 0%,#f7f4e3 45%,#efe9cf 46%,#e8e0bd 100%) !important}',
      /*
       * XP press: the surface darkens and the bevel flips (bright inside becomes a shadow), plus a
       * 1px nudge so a click is felt even when the pointer barely moves.
       */
      '.AnXs9G_options button:active,.AnXs9G_header button:not(.AnXs9G_close):active{',
      '  background:linear-gradient(180deg,#deddd7 0%,#e3e2dc 55%,#eeede7 100%) !important;',
      '  box-shadow:inset 1px 1px 0 #b8b7b1,inset -1px -1px 0 #fff !important;',
      '  padding-top:1px !important}',
      '.AnXs9G_navCell:active{background:#b3cdf2 !important}',
      /*
       * Field surfaces: the host paints `._input_181ew_115` with `--dsw-alias-bg-layer-3` and
       * `label-primary` text. The token above covers it; this rule is the belt-and-braces version for
       * any other input/textarea inside the dialog (border, radius, placeholder).
       */
      '.AnXs9G_options input:not([type="range"]):not([type="checkbox"]):not([type="radio"]),',
      '.AnXs9G_options textarea,.AnXs9G_panel input:not([type="range"]):not([type="checkbox"]):not([type="radio"]),',
      '.AnXs9G_panel textarea,.luc-panel-skin input:not([type="range"]):not([type="checkbox"]):not([type="radio"]),',
      '.luc-panel-skin textarea{background:#fff !important;border:1px solid #7f9db9 !important;',
      '  border-radius:0 !important;color:#1a1a1a !important;',
      '  box-shadow:inset 1px 1px 0 rgba(0,0,0,.10) !important}',
      '.AnXs9G_options input::placeholder,.AnXs9G_options textarea::placeholder,',
      '.luc-panel-skin input::placeholder,.luc-panel-skin textarea::placeholder{color:#777 !important}',
      /*
       * Switch knob. The host paints `._thumb_1ik0f_33` with `--dsw-alias-switch-thumb` (near white),
       * which disappears on the pale XP track — the green makes the position readable in light mode.
       * Matched by class substring so the build hash (`_1ik0f_`) can change freely.
       */
      '.AnXs9G_options [class*="_switch_"] [class*="_thumb_"],',
      '.luc-panel-skin [class*="_switch_"] [class*="_thumb_"]{background:#3f9c35 !important;',
      '  box-shadow:0 1px 1px rgba(0,0,0,.35) !important}',
      '.luc-set-hint{font-size:12px;color:var(--dsw-alias-label-secondary)}',
      '.luc-set-input{flex:1 1 auto;min-width:0;height:26px;padding:0 8px;box-sizing:border-box;',
      '  font:12px/1 "LuciaPixel","SimSun",Tahoma,sans-serif;color:#3a4162;',
      '  background:#fff;border:1px solid var(--dsw-alias-border-l2);border-radius:4px}',
      '.luc-set-input:focus{outline:none;border-color:#e08fb8;',
      '  box-shadow:inset 0 1px 2px rgba(90,74,150,.25)}',
      '.luc-set-check{display:flex;align-items:center;gap:8px;font-size:12px;',
      '  color:var(--dsw-alias-label-secondary);cursor:pointer}',
      '.luc-set-check input{width:15px;height:15px;accent-color:#e08fb8;cursor:pointer}',
      '@media (prefers-reduced-motion:reduce){.luc-win *,.luc-mark *{animation:none!important}}',
          /* ================= Lucia settings dialog (MUST stay last in this sheet) ================= */
      'html body .luc-panel-skin,body[data-ds-dark-theme] .luc-panel-skin{',
      '  background:linear-gradient(165deg,#241b2e 0%,#1a1626 55%,#151a2b 100%) !important;',
      '  border:1px solid rgba(242,169,206,.30) !important;border-radius:14px !important;',
      '  box-shadow:0 24px 70px -26px rgba(0,0,0,.9),0 0 0 1px rgba(255,255,255,.05) inset !important;',
      '  overflow:hidden !important;',
      '  --dsw-alias-bg-base:#1a1626;--dsw-alias-bg-layer-1:#241b2e;--dsw-alias-bg-layer-2:#1a1626;',
      '  --dsw-alias-bg-layer-3:#2a2036;--dsw-alias-bg-layer-4:#151a2b;',
      '  --dsw-static-neutral-bluish-55:#2a2036;--dsw-static-neutral-bluish-850:#1a1626;',
      '  --dsw-alias-label-primary:#f4ecf7;--dsw-alias-label-secondary:#c9b9d6;',
      '  --dsw-radius-sm:8px;--dsw-radius-md:10px;--dsw-radius-lg:14px}',
      'html body .luc-panel-skin .AnXs9G_nav,',
      'html body .luc-panel-skin .AnXs9G_options,',
      'html body .luc-panel-skin .AnXs9G_panel{background:transparent !important;color:#f4ecf7 !important}',
      'html body .luc-panel-skin .AnXs9G_nav{border-right:1px solid rgba(255,255,255,.07) !important}',
      'html body .luc-panel-skin .AnXs9G_header{',
      '  background:linear-gradient(90deg,#f6b6d4,#c9a6f0 52%,#8fdcf0) !important;',
      '  color:#3a1f33 !important;border-bottom:1px solid rgba(255,255,255,.65) !important;',
      '  box-shadow:inset 0 1px 0 rgba(255,255,255,.85) !important}',
      'html body .luc-panel-skin .AnXs9G_close{color:#3a1f33 !important}',
      'html body .luc-panel-skin .AnXs9G_navCell{',
      '  border-radius:8px !important;color:#e4d6ee !important;margin:2px 6px !important}',
      'html body .luc-panel-skin .AnXs9G_navCell:hover{background:rgba(242,169,206,.18) !important;color:#fff !important}',
      'html body .luc-panel-skin .AnXs9G_navCell.AnXs9G_active{',
      '  background:linear-gradient(90deg,rgba(242,169,206,.34),rgba(201,166,240,.22)) !important;',
      '  color:#fff !important;box-shadow:0 0 14px -6px rgba(242,169,206,.9)}',
      'html body .luc-panel-skin .AnXs9G_navIcon,',
      'html body .luc-panel-skin .AnXs9G_navTitle{color:inherit !important}',
      'html body .luc-panel-skin input:not([type="range"]):not([type="checkbox"]):not([type="radio"]),',
      'html body .luc-panel-skin textarea{',
      '  background:rgba(255,255,255,.06) !important;color:#f4ecf7 !important;',
      '  border:1px solid rgba(242,169,206,.32) !important;border-radius:8px !important}',
          /* ---- Lucia: content cards inside the settings dialog ---- */
      'html body .luc-panel-skin .AnXs9G_options [class*="_card"],',
      'html body .luc-panel-skin .AnXs9G_options > div{',
      '  background:linear-gradient(165deg,rgba(55,40,66,.94),rgba(32,30,52,.94)) !important;',
      '  border:1px solid rgba(242,169,206,.20) !important;border-radius:12px !important;',
      '  box-shadow:0 12px 34px -22px rgba(0,0,0,.95) !important;color:#f4ecf7 !important}',
      'html body .luc-panel-skin .AnXs9G_options [class*="_card"] *{color:inherit !important}',
      'html body .luc-panel-skin .AnXs9G_options [class*="_primary"],',
      'html body .luc-panel-skin .AnXs9G_options button[class*="_primary"]{',
      '  background:linear-gradient(90deg,#f2a9ce,#c9a6f0) !important;color:#3a1f33 !important;',
      '  border:none !important;border-radius:9px !important}',
      'html body .luc-panel-skin .AnXs9G_options button:not([class*="_primary"]){',
      '  background:rgba(255,255,255,.06) !important;color:#f4ecf7 !important;',
      '  border:1px solid rgba(242,169,206,.35) !important;border-radius:9px !important}',
      'html body .luc-panel-skin .AnXs9G_options [class*="_divider"],',
      'html body .luc-panel-skin .AnXs9G_options hr{',
      '  background:rgba(255,255,255,.10) !important;border-color:rgba(255,255,255,.10) !important}',
          /* ================= Lucia settings: light glass (final, wins over dark + XP) ================= */
      'html body .luc-panel-skin,body[data-ds-dark-theme] .luc-panel-skin{',
      '  background:linear-gradient(165deg,rgba(253,241,247,.985) 0%,rgba(243,246,255,.98) 55%,rgba(247,241,255,.985) 100%) !important;',
      '  border:1px solid rgba(242,169,206,.55) !important;border-radius:14px !important;',
      '  box-shadow:0 26px 70px -30px rgba(120,80,120,.55),0 0 0 1px rgba(255,255,255,.75) inset !important;',
      '  overflow:hidden !important;',
      '  --dsw-alias-bg-base:#fdf1f7;--dsw-alias-bg-layer-1:#ffffff;--dsw-alias-bg-layer-2:#fdf6fa;',
      '  --dsw-alias-bg-layer-3:#ffffff;--dsw-alias-bg-layer-4:#f8f2fb;',
      '  --dsw-static-neutral-bluish-55:#ffffff;--dsw-static-neutral-bluish-850:#f2ebf6;',
      '  --dsw-alias-label-primary:#3a1f33;--dsw-alias-label-secondary:#7d5f76;',
      '  --dsw-radius-sm:8px;--dsw-radius-md:10px;--dsw-radius-lg:14px}',
      'html body .luc-panel-skin .AnXs9G_header{',
      '  background:linear-gradient(90deg,#f9c6dd,#d3b4f2 52%,#a6e6f6) !important;',
      '  color:#3a1f33 !important;border-bottom:1px solid rgba(255,255,255,.75) !important;',
      '  box-shadow:inset 0 1px 0 rgba(255,255,255,.9) !important}',
      'html body .luc-panel-skin .AnXs9G_close{color:#3a1f33 !important}',
      'html body .luc-panel-skin .AnXs9G_nav{background:transparent !important;',
      '  border-right:1px solid rgba(58,31,51,.10) !important}',
      'html body .luc-panel-skin .AnXs9G_options{background:transparent !important;color:#3a1f33 !important}',
      'html body .luc-panel-skin .AnXs9G_navCell{',
      '  background:transparent !important;border:none !important;box-shadow:none !important;',
      '  border-radius:9px !important;color:#4a3350 !important;margin:2px 6px !important}',
      'html body .luc-panel-skin .AnXs9G_navCell:hover{background:rgba(242,169,206,.22) !important;color:#3a1f33 !important}',
      'html body .luc-panel-skin .AnXs9G_navCell.AnXs9G_active{',
      '  background:linear-gradient(90deg,#f2a9ce,#c9a6f0) !important;color:#fff !important;',
      '  box-shadow:0 6px 16px -10px rgba(200,120,170,.9) !important}',
      'html body .luc-panel-skin .AnXs9G_navIcon,',
      'html body .luc-panel-skin .AnXs9G_navTitle{color:inherit !important}',
      'html body .luc-panel-skin .AnXs9G_options [class*="_card"],',
      'html body .luc-panel-skin .AnXs9G_options > div{',
      '  background:rgba(255,255,255,.78) !important;',
      '  border:1px solid rgba(242,169,206,.34) !important;border-radius:12px !important;',
      '  box-shadow:0 10px 28px -22px rgba(140,100,140,.8) !important;color:#3a1f33 !important}',
      'html body .luc-panel-skin .AnXs9G_options [class*="_card"] *{color:inherit !important}',
      'html body .luc-panel-skin .AnXs9G_options [class*="_primary"]{',
      '  background:linear-gradient(90deg,#f2a9ce,#c9a6f0) !important;color:#3a1f33 !important;',
      '  border:none !important;border-radius:9px !important}',
      'html body .luc-panel-skin .AnXs9G_options button:not([class*="_primary"]){',
      '  background:rgba(255,255,255,.75) !important;color:#3a1f33 !important;',
      '  border:1px solid rgba(242,169,206,.5) !important;border-radius:9px !important}',
      'html body .luc-panel-skin input:not([type="range"]):not([type="checkbox"]):not([type="radio"]),',
      'html body .luc-panel-skin textarea{',
      '  background:#fff !important;color:#3a1f33 !important;',
      '  border:1px solid rgba(242,169,206,.55) !important;border-radius:8px !important}',
      'html body .luc-panel-skin input::placeholder,html body .luc-panel-skin textarea::placeholder{',
      '  color:#a98fa4 !important}',
      'html body .luc-panel-skin .AnXs9G_options [class*="_divider"],',
      'html body .luc-panel-skin .AnXs9G_options hr{',
      '  background:rgba(58,31,51,.10) !important;border-color:rgba(58,31,51,.10) !important}',
          /* Lucia: balance chip in the card title bar. */
      '.luc-bal{margin-left:8px;padding:1px 7px;border-radius:9px;font-size:11px;letter-spacing:.02em;',
      '  flex:0 0 auto;max-width:96px;overflow:hidden;text-overflow:ellipsis;',
      '  color:#3a1f33;background:linear-gradient(90deg,rgba(242,169,206,.85),rgba(201,166,240,.8));',
      '  border:1px solid rgba(255,255,255,.6);box-shadow:0 0 8px -2px rgba(242,169,206,.8);white-space:nowrap}',
      '.luc-bal[data-ok="0"]{opacity:.55;background:rgba(255,255,255,.35)}',
      /* slogan chip, sitting right of the balance readout in the terminal title bar */
      /* Push the slogan to the far right so a growing balance can never crowd it. */
      '.luc-slogan{margin-left:auto;flex:0 0 auto;padding:1px 7px;border-radius:9px;white-space:nowrap;',
      '  font:700 11px/1.2 "Source Han Serif SC","思源宋体","Microsoft YaHei",serif;letter-spacing:.04em;',
      '  color:#3a1f33;background:rgba(255,255,255,.62);border:1px solid rgba(255,255,255,.75);',
      '  box-shadow:0 0 8px -2px rgba(143,220,240,.75)}',
      /* header: no plate, no frosted glass — the wallpaper stays visible */
      'html body #luc-frame .luc-status{display:none !important}',
      'html body #luc-frame .luc-frame-top{background:transparent !important;border-bottom:0 !important;box-shadow:none !important;backdrop-filter:none !important;-webkit-backdrop-filter:none !important}',
      'html body .an3WzG_header{background:transparent !important;backdrop-filter:none !important;-webkit-backdrop-filter:none !important;border-bottom:0 !important;box-shadow:none !important}',
      /* right card: the nine lines, sized like the old monitor card */
      'html body .luc-pan.luc-quote-pan{align-self:stretch !important;display:flex !important;flex-direction:column !important}',
      'html body .luc-quote-pan .luc-pan-body{flex:1 1 auto !important;display:flex !important;flex-direction:column !important;justify-content:center !important;align-items:center !important;gap:10px !important;padding:14px 12px 12px !important}',
      'html body .luc-quote{display:flex;align-items:center;justify-content:center;text-align:center;animation:luc-quote-in .5s ease both}',
      'html body .luc-quote p{margin:0;font:16px/1.85 "STXingkai","华文行楷","SimSun",serif;color:rgba(58,31,51,.86);letter-spacing:.03em}',
      'html body .luc-quote-by{font:11px/1 "STXingkai","华文行楷",serif;color:rgba(58,31,51,.45);letter-spacing:.12em}',
      'html body .luc-quote-dots{display:flex;gap:5px;justify-content:center}',
      'html body .luc-quote-dots i{width:4px;height:4px;border-radius:50%;background:rgba(58,31,51,.18)}',
      'html body .luc-quote-dots i.on{background:#EAA1B8;box-shadow:0 0 6px rgba(234,161,184,.85)}',
      '@keyframes luc-quote-in{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}',
      /* glass cards; title bars keep the original pastel style */
      'html body .luc-pan,html body .luc-win{border-radius:10px !important;border:1px solid rgba(255,255,255,.65) !important;',
      '  background:rgba(255,255,255,.07) !important;',
      '  backdrop-filter:none !important;-webkit-backdrop-filter:none !important;',
      '  box-shadow:0 8px 24px -14px rgba(10,20,40,.55),inset 0 1px 0 rgba(255,255,255,.7) !important;overflow:hidden !important}',
      'html body .luc-dial{',
      '  background:linear-gradient(135deg,rgba(255,214,236,.92),rgba(214,196,255,.9) 52%,rgba(190,240,255,.9)) !important;border:1px solid rgba(255,255,255,.85) !important;',
      '  border-radius:6px !important;color:#3a1f33 !important;font-family:"Microsoft YaHei",sans-serif !important;',
      '  box-shadow:0 0 12px -4px rgba(234,161,184,.75) !important;text-shadow:0 1px 0 rgba(255,255,255,.65) !important;letter-spacing:.04em !important}',
      'html body .luc-dial:hover{background:linear-gradient(135deg,rgba(255,228,244,.95),rgba(226,212,255,.94) 52%,rgba(204,245,255,.94)) !important}',
      'html body .luc-clock{font-weight:800 !important;letter-spacing:.12em !important;',
      '  background:linear-gradient(120deg,#ff8fb8 0%,#b58cff 45%,#63e6f0 100%) !important;',
      '  -webkit-background-clip:text !important;background-clip:text !important;color:transparent !important;',
      '  -webkit-text-fill-color:transparent !important;filter:drop-shadow(0 2px 10px rgba(60,120,200,.35)) !important}',
      'html body .luc-daybar{background:rgba(20,32,58,.14) !important;border:1px solid rgba(30,48,80,.25) !important}',
      'html body .luc-mon-lbl{color:#2a3a56 !important;font-weight:700 !important}',
      'html body .luc-mon-val{color:#0e6f8f !important}',
      /* context bar: one continuous sakura-pink pill, no chunky gaps */
      'html body .luc-track{gap:0 !important;height:8px !important;background:rgba(255,255,255,.18) !important;',
      '  border:1px solid rgba(255,255,255,.55) !important;border-radius:999px !important;overflow:hidden !important;',
      '  box-shadow:inset 0 1px 3px rgba(20,32,58,.28) !important}',
      'html body .luc-track i{flex:1 1 0 !important;margin:0 !important;border:0 !important;border-radius:0 !important;',
      '  background:transparent !important;box-shadow:none !important}',
      'html body .luc-track i.on{background:linear-gradient(90deg,#65E4E8 0%,#c9a6f0 55%,#EAA1B8 100%) !important;',
      '  box-shadow:0 0 6px rgba(101,228,232,.75) !important}',
      'html body .luc-glass-btn{left:46px !important}',
      /* white-card mode: toggle via the sidebar button (persisted) */
      'html body[data-luc-glass="white"] .luc-pan,html body[data-luc-glass="white"] .luc-win{',
      '  background:linear-gradient(165deg,rgba(253,240,246,.98),rgba(240,246,255,.97) 55%,rgba(245,240,255,.98)) padding-box,',
      '    linear-gradient(140deg,#f2a9ce,#c9a6f0 45%,#8fdcf0) border-box !important;',
      '  border:2px solid transparent !important;border-radius:12px !important;backdrop-filter:none !important;',
      '  -webkit-backdrop-filter:none !important}',
      /* transparent mode: title bars become translucent pastel too (white mode keeps the solid gradient) */
      'html body:not([data-luc-glass="white"]) .luc-pan-bar,html body:not([data-luc-glass="white"]) .luc-bar{',
      '  background:linear-gradient(90deg,rgba(246,182,212,.42),rgba(201,166,240,.34) 52%,rgba(143,220,240,.38)) !important;',
      '  border-bottom:1px solid rgba(255,255,255,.5) !important;box-shadow:none !important}',
      'html body .luc-track{display:block !important;flex:1 1 auto !important;height:5px !important;margin:0 4px !important;',
      '  background:rgba(58,31,51,.1) !important;border:0 !important;border-radius:999px !important;',
      '  box-shadow:none !important;overflow:hidden !important;min-width:0 !important}',
      'html body .luc-track i{display:block !important;height:100% !important;margin:0 !important;border:0 !important;',
      '  border-radius:999px !important;background:linear-gradient(90deg,#65E4E8 0%,#c9a6f0 55%,#EAA1B8 100%) !important;',
      '  box-shadow:0 0 8px rgba(101,228,232,.75) !important}',
      /* status marks: four-point spark like the new-session icon */
      'html body .luc-pan-dot{width:14px !important;height:14px !important;flex:0 0 14px !important;border-radius:0 !important;border:0 !important;',
      '  background:linear-gradient(135deg,#65E4E8 0%,#c9a6f0 55%,#EAA1B8 100%) !important;',
      '  box-shadow:0 0 8px rgba(234,161,184,.7) !important;',
      '  clip-path:polygon(50% 0%,60% 40%,100% 50%,60% 60%,50% 100%,40% 60%,0% 50%,40% 40%) !important;}',
      'html body .luc-led{width:16px !important;height:16px !important;flex:0 0 16px !important;border-radius:0 !important;border:0 !important;',
      '  background:linear-gradient(135deg,#ffd3e6 0%,#EAA1B8 55%,#e884b4 100%) !important;',
      '  box-shadow:0 0 8px rgba(234,161,184,.8) !important;',
      '  clip-path:polygon(50% 0%,60% 40%,100% 50%,60% 60%,50% 100%,40% 60%,0% 50%,40% 40%) !important;}',
      'html body .luc-led.is-busy{background:linear-gradient(135deg,#cdefff 0%,#65b8ff 55%,#4c7dff 100%) !important;',
      '  box-shadow:0 0 8px rgba(101,184,255,.85) !important}',
      'html body .luc-led.is-offline{background:linear-gradient(135deg,#e6e6ea,#9a9aa8) !important;',
      '  box-shadow:0 0 6px rgba(140,140,160,.6) !important}',
      /* center avatar: circular */
      'html body .luc-well{width:106px !important;height:106px !important;flex:0 0 106px !important;border-radius:50% !important;',
      '  clip-path:circle(50% at 50% 50%) !important;',
      '  border:2px solid rgba(255,255,255,.9) !important;overflow:hidden !important;',
      '  box-shadow:0 6px 16px -8px rgba(20,30,60,.55) !important}',
      'html body .luc-well .luc-shot,html body .luc-well img{width:100% !important;height:100% !important;object-fit:cover !important}',
      /* status name: rounded cute font */
      'html body .luc-name{font-family:"YouYuan","\u5e7c\u5706","Yuanti SC","ZCOOL KuaiLe","Microsoft YaHei",sans-serif !important;',
      '  letter-spacing:.06em !important;background-image:linear-gradient(95deg,#ff8fb8 0%,#f2a9ce 45%,#c9a6f0 75%,#8fdcf0 100%) !important;',
      '  -webkit-background-clip:text !important;background-clip:text !important;color:transparent !important;',
      '  -webkit-text-fill-color:transparent !important;text-shadow:none !important;',
      '  filter:none !important}',
      /* transparent mode: no white rim on the circular avatar */
      'html body:not([data-luc-glass="white"]) .luc-well{border:0 !important;',
      '  box-shadow:0 6px 16px -8px rgba(20,30,60,.55) !important}',
      /* slogan under the avatar: absolute so it never changes card height */
      'html body .luc-body{position:relative !important}',
      'html body .luc-slogan{position:absolute !important;left:14px !important;bottom:0 !important;width:106px !important;',
      '  margin:0 !important;padding:0 !important;text-align:center !important;font:400 10px/1.5 "Microsoft YaHei","PingFang SC",sans-serif !important;',
      '  letter-spacing:.02em !important;color:rgba(58,31,51,.58) !important;background:none !important;border:0 !important;',
      '  border-radius:0 !important;box-shadow:none !important;text-shadow:none !important;white-space:nowrap !important;z-index:3 !important}',
      'html body .luc-lib-btn{left:78px !important}',
      /* wallpaper / avatar manager panel */
      'html body .luc-lib-mask{position:fixed;inset:0;z-index:9999;display:flex;align-items:center;justify-content:center;background:rgba(12,18,34,.5);backdrop-filter:blur(4px)}',
      'html body .luc-lib-panel{width:min(440px,92vw);max-height:74vh;display:flex;flex-direction:column;border-radius:14px;background:rgba(250,252,255,.97);color:#2a2238;overflow:hidden;',
      '  box-shadow:0 20px 60px -20px rgba(8,16,36,.65),0 0 0 1px rgba(255,255,255,.6);font-family:"Microsoft YaHei",sans-serif}',
      'html body .luc-lib-head{display:flex;align-items:center;justify-content:space-between;padding:12px 16px;background:linear-gradient(90deg,#f6b6d4,#c9a6f0 52%,#8fdcf0);font-weight:700}',
      'html body .luc-lib-title{font-size:14px;letter-spacing:.06em;color:#3a1f33}',
      'html body .luc-lib-close{border:0;background:rgba(255,255,255,.6);width:24px;height:24px;border-radius:50%;cursor:pointer;color:#3a1f33}',
      'html body .luc-lib-tabs{display:flex;gap:6px;padding:10px 14px 0}',
      'html body .luc-lib-tab{border:0;background:transparent;padding:5px 12px;border-radius:8px;cursor:pointer;color:#7a6a82;font-size:12px}',
      'html body .luc-lib-tab.is-on{background:#f2a9ce;color:#fff;font-weight:700}',
      'html body .luc-lib-body{padding:10px 14px;overflow:auto;display:flex;flex-direction:column;gap:8px;flex:1 1 auto}',
      'html body .luc-lib-row{display:flex;align-items:center;gap:10px;padding:8px 10px;border-radius:10px;background:rgba(255,255,255,.7);border:1px solid rgba(255,255,255,.9);box-shadow:0 4px 12px -10px rgba(40,50,90,.5)}',
      'html body .luc-lib-thumb{width:38px;height:38px;border-radius:50%;object-fit:cover;flex:0 0 38px;box-shadow:0 0 0 2px rgba(255,255,255,.9)}',
      'html body .luc-lib-tag{width:38px;height:38px;border-radius:10px;background:linear-gradient(135deg,#ffd3e6,#c9a6f0 55%,#8fe6f0);flex:0 0 38px;display:flex;align-items:center;justify-content:center;font-size:10px;color:#3a1f33}',
      'html body .luc-lib-name{flex:1 1 auto;font-size:12px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
      'html body .luc-lib-del{border:0;background:rgba(234,120,160,.15);color:#c04a7a;font-size:11px;padding:4px 10px;border-radius:8px;cursor:pointer}',
      'html body .luc-lib-del:hover{background:#f2a9ce;color:#fff}',
      'html body .luc-lib-foot{padding:10px 14px 14px}',
      'html body .luc-lib-add{width:100%;padding:8px;border-radius:10px;border:1px dashed #c9a6f0;background:rgba(255,255,255,.7);color:#7a5a9a;font-size:12px;cursor:pointer}',
      'html body .luc-lib-add:hover{background:rgba(242,169,206,.15)}',
      'html body .luc-lib-empty{padding:20px;text-align:center;color:#9a8ea2;font-size:12px}',
      /* composer: pink-blue gradient, selectors work inside isolated realms too */
      ':is([data-composer-card], [data-composer-seat] [class*="_card"], [data-conversation-region="composer"] [class*="_card"]){',
      '  background:linear-gradient(105deg,rgba(246,182,212,.95) 0%,rgba(201,166,240,.92) 52%,rgba(143,220,240,.95) 100%) !important;',
      '  border:1px solid rgba(255,255,255,.82) !important;border-radius:18px !important;',
      '  -webkit-backdrop-filter:blur(10px) saturate(130%) !important;backdrop-filter:blur(10px) saturate(130%) !important;',
      '  color:#3a1f33 !important;caret-color:#8a3f6a !important;',
      '  box-shadow:0 12px 34px -16px rgba(58,31,51,.5),inset 0 1px 0 rgba(255,255,255,.85),0 0 26px -14px rgba(242,169,206,.85) !important}',
      ':is([data-composer-card], [data-composer-seat] [class*="_card"], [data-conversation-region="composer"] [class*="_card"]):focus-within{',
      '  box-shadow:0 14px 38px -16px rgba(58,31,51,.55),inset 0 1px 0 rgba(255,255,255,.9),0 0 30px -12px rgba(242,169,206,.95) !important}',
      ':is([data-composer-card], [data-composer-seat] [class*="_card"], [data-conversation-region="composer"] [class*="_card"]) [class*="_placeholder"], :is([data-composer-card], [data-composer-seat] [class*="_card"], [data-conversation-region="composer"] [class*="_card"]) [contenteditable="true"]{color:rgba(58,31,51,.55) !important}',
      ':is([data-composer-card], [data-composer-seat] [class*="_card"], [data-conversation-region="composer"] [class*="_card"]) button{',
      '  background:rgba(255,255,255,.5) !important;border:1px solid rgba(255,255,255,.7) !important;color:#3a1f33 !important;',
      '  border-radius:10px !important;box-shadow:none !important}',
      ':is([data-composer-card], [data-composer-seat] [class*="_card"], [data-conversation-region="composer"] [class*="_card"]) button[class*="_add"]{border-radius:999px !important;background:rgba(255,255,255,.5) !important;',
      '  border:1px solid rgba(255,255,255,.75) !important;color:#3a1f33 !important}',
      ':is([data-composer-card], [data-composer-seat] [class*="_card"], [data-conversation-region="composer"] [class*="_card"]) button[class*="_primary"]{border-radius:999px !important;border:0 !important;',
      '  background:linear-gradient(135deg,#ff8fbe 0%,#c9a6f0 52%,#6fdcff 100%) !important;color:#fff !important;',
      '  box-shadow:0 0 18px -4px rgba(242,169,206,.9) !important}',
      /* liquid glass mode: refraction via SVG displacement + blur + specular rim */
      'html body[data-luc-glass="liquid"] .luc-pan,html body[data-luc-glass="liquid"] .luc-win{',
      '  background:linear-gradient(160deg,rgba(255,255,255,.14),rgba(255,255,255,.03) 42%,rgba(190,230,255,.08) 100%) !important;',
      '  border:1px solid rgba(255,255,255,.62) !important;border-radius:22px !important;',
      '  -webkit-backdrop-filter:url(#luc-liquid) blur(0.9px) saturate(165%) !important;backdrop-filter:url(#luc-liquid) blur(0.9px) saturate(165%) !important;',
      '  box-shadow:inset 0 1px 1px rgba(255,255,255,.9),inset 0 -2px 8px rgba(120,160,220,.35),inset 3px 0 8px rgba(255,255,255,.3),inset -3px 0 8px rgba(143,220,240,.3),0 18px 46px -22px rgba(10,20,40,.6),0 0 32px -14px rgba(255,255,255,.85) !important}',
      'html body[data-luc-glass="liquid"] .luc-pan-bar,html body[data-luc-glass="liquid"] .luc-bar{',
      '  background:transparent !important;border-bottom:0 !important;box-shadow:none !important;',
      '  -webkit-backdrop-filter:none !important;backdrop-filter:none !important;', 
      '  color:#ffffff !important;text-shadow:0 1px 3px rgba(8,16,36,.55) !important}',
      'html body[data-luc-glass="liquid"] .luc-title{color:#ffffff !important}',
      'html body[data-luc-glass="liquid"] :is([data-composer-card], [data-composer-seat] [class*="_card"], [data-conversation-region="composer"] [class*="_card"]){',
      '  background:linear-gradient(150deg,rgba(255,255,255,.14),rgba(255,255,255,.03) 45%,rgba(190,235,255,.08)) !important;',
      '  border:1px solid rgba(255,255,255,.65) !important;border-radius:22px !important;',
      '  -webkit-backdrop-filter:url(#luc-liquid) blur(0.9px) saturate(165%) !important;backdrop-filter:url(#luc-liquid) blur(0.9px) saturate(165%) !important;',
      '  box-shadow:inset 0 1px 1px rgba(255,255,255,.9),inset 0 -2px 8px rgba(120,160,220,.35),inset 3px 0 8px rgba(255,255,255,.3),inset -3px 0 8px rgba(143,220,240,.3),0 18px 46px -22px rgba(10,20,40,.6),0 0 32px -14px rgba(255,255,255,.85) !important}',
      '.luc-glass-btn{left:46px !important}',
      '.luc-lib-btn{left:78px !important}',
    ].join('\n') + '\n' + LUCIA_SKIN;


    function Style() {
      return h('style', { 'data-lucia': '', 'data-skin': skin }, CSS);
    }



    /* Balance chip in the card title bar. React re-renders wipe it, so it re-attaches itself. */
    function mountBalanceChip() {
      if (typeof document === 'undefined') return;

      const ensure = function () {
        let chip = document.querySelector('.luc-bal');
        const bar = document.querySelector('.luc-bar');
        if (!chip) {
          if (!bar) return null;
          chip = document.createElement('span');
          chip.className = 'luc-bal';
          chip.textContent = '\u4f59\u989d --';
          const btns = bar.querySelector('.luc-btns');
          if (btns) bar.insertBefore(chip, btns);
          else bar.appendChild(chip);
        }
        /*
         * The slogan rides along right of the balance readout. Checked on every tick rather than
         * only when the chip is created: a chip left over from an older mount must still get one.
         */
        /* Slogan sits under the avatar (absolute, so the card height never changes). */
        let slogan = document.querySelector('.luc-slogan');
        if (!slogan) {
          slogan = document.createElement('span');
          slogan.className = 'luc-slogan';
          slogan.textContent = '灰鸦小队 · 队长';
        }
        const body = document.querySelector('.luc-body');
        if (body && slogan.parentElement !== body) body.appendChild(slogan);
        return chip;
      };

      const load = function () {
        const chip = ensure();
        if (!chip) return;
        const paint = function (text, ok) {
          chip.textContent = text;
          chip.setAttribute('data-ok', ok ? '1' : '0');
        };
        fetch('/lucia-theme/balance', { cache: 'no-store' })
          .then(function (r) { return r.json(); })
          .then(function (json) {
            if (!json || json.ok !== true) { paint('\u4f59\u989d --', false); return; }
            const d = json.value || json;
            let wallet = null;
            if (d && d.status === 'ready' && Array.isArray(d.value) && d.value.length) {
              wallet = d.value.filter(function (w) { return w.currency === 'CNY'; })[0] || d.value[0];
            } else if (d && d.balance !== undefined && d.balance !== null) {
              wallet = { currency: d.currency || 'CNY', balance: d.balance };
            }
            if (!wallet) { paint('\u4f59\u989d --', false); return; }
            const sym = wallet.currency === 'USD' ? '$' : '\u00a5';
            const amount = Number(wallet.balance);
            const shown = Number.isFinite(amount) ? amount.toFixed(2) : String(wallet.balance);
            paint('\u4f59\u989d ' + sym + shown, true);
          })
          .catch(function () {
            const c = document.querySelector('.luc-bal');
            if (c) { c.textContent = '\u4f59\u989d --'; c.setAttribute('data-ok', '0'); }
          });
      };

      load();
      if (mountBalanceChip.timer) clearInterval(mountBalanceChip.timer);
      mountBalanceChip.timer = setInterval(load, 30000);
      if (mountBalanceChip.watch) clearInterval(mountBalanceChip.watch);
      mountBalanceChip.watch = setInterval(ensure, 4000);
    }

    /* Sidebar floor: the system id line and the oversized 9072 watermark. */
    /* Bottom dock status: an in-world line with a live clock, self-healing like the side deco. */

    /* Header cleanup: hide the rotating plate and drop the frosted band, self-healing. */
    function mountHeaderClean() {
      if (typeof document === 'undefined') return;
      const ensure = function () {
        const plate = document.querySelector('#luc-frame .luc-status');
        if (plate) plate.style.setProperty('display', 'none', 'important');
        const band = document.querySelector('#luc-frame .luc-frame-top');
        if (band) {
          band.style.setProperty('background', 'transparent', 'important');
          band.style.setProperty('border-bottom', '0', 'important');
          band.style.setProperty('box-shadow', 'none', 'important');
          band.style.setProperty('backdrop-filter', 'none', 'important');
        }
      };
      ensure();
      if (mountHeaderClean.timer) clearInterval(mountHeaderClean.timer);
      mountHeaderClean.timer = setInterval(ensure, 1500);
    }

    function openLibraryPanel() {
      if (typeof document === 'undefined') return;
      const old = document.querySelector('.luc-lib-mask');
      if (old) old.remove();
      const mask = document.createElement('div');
      mask.className = 'luc-lib-mask';
      const panel = document.createElement('div');
      panel.className = 'luc-lib-panel';
      const head = document.createElement('div');
      head.className = 'luc-lib-head';
      const title = document.createElement('span');
      title.className = 'luc-lib-title';
      title.textContent = '\u58c1\u7eb8 / \u5934\u50cf';
      const close = document.createElement('button');
      close.type = 'button';
      close.className = 'luc-lib-close';
      close.textContent = '\u2715';
      head.appendChild(title); head.appendChild(close);
      const tabs = document.createElement('div');
      tabs.className = 'luc-lib-tabs';
      const tabBg = document.createElement('button');
      tabBg.type = 'button';
      tabBg.className = 'luc-lib-tab';
      tabBg.textContent = '\u58c1\u7eb8';
      const tabFace = document.createElement('button');
      tabFace.type = 'button';
      tabFace.className = 'luc-lib-tab';
      tabFace.textContent = '\u5934\u50cf';
      tabs.appendChild(tabBg); tabs.appendChild(tabFace);
      const body = document.createElement('div');
      body.className = 'luc-lib-body';
      const foot = document.createElement('div');
      foot.className = 'luc-lib-foot';
      const addBtn = document.createElement('button');
      addBtn.type = 'button';
      addBtn.className = 'luc-lib-add';
      const input = document.createElement('input');
      input.type = 'file';
      input.style.display = 'none';
      foot.appendChild(addBtn); foot.appendChild(input);
      panel.appendChild(head); panel.appendChild(tabs); panel.appendChild(body); panel.appendChild(foot);
      mask.appendChild(panel); document.body.appendChild(mask);
      let mode = 'bg';
      function removeEntry(kind, entry) {
        const total = kind === 'bg' ? SCENE_LIST.length : FACE_LIST.length;
        if (total <= 1) { window.alert('\u81f3\u5c11\u4fdd\u7559\u4e00\u9879'); return; }
        if (!window.confirm('\u786e\u5b9a\u5220\u9664\u300c' + (entry.label || '\u81ea\u5b9a\u4e49') + '\u300d\u5417\uff1f')) return;
        if (entry.builtin) {
          const hidden = libHidden();
          const target = kind === 'bg' ? hidden.bg : hidden.face;
          if (target.indexOf(entry.id) === -1) target.push(entry.id);
          libHiddenSave(hidden);
          window.location.reload();
          return;
        }
        fetch('/lucia-theme/library/delete', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ kind: kind, id: entry.id }),
        }).then(function () { window.location.reload(); })
          .catch(function () { window.alert('\u5220\u9664\u5931\u8d25'); });
      }
      function render() {
        tabBg.className = 'luc-lib-tab' + (mode === 'bg' ? ' is-on' : '');
        tabFace.className = 'luc-lib-tab' + (mode === 'face' ? ' is-on' : '');
        while (body.firstChild) body.removeChild(body.firstChild);
        const list = mode === 'bg' ? SCENE_LIST : FACE_LIST;
        list.forEach(function (entry) {
          const row = document.createElement('div');
          row.className = 'luc-lib-row';
          if (mode === 'face') {
            const img = document.createElement('img');
            img.className = 'luc-lib-thumb';
            img.src = entry.src;
            img.alt = '';
            row.appendChild(img);
          } else {
            const tag = document.createElement('span');
            tag.className = 'luc-lib-tag';
            tag.textContent = '\u58c1\u7eb8';
            row.appendChild(tag);
          }
          const name = document.createElement('span');
          name.className = 'luc-lib-name';
          name.textContent = entry.label || (mode === 'bg' ? '\u81ea\u5b9a\u4e49\u58c1\u7eb8' : '\u81ea\u5b9a\u4e49\u5934\u50cf');
          row.appendChild(name);
          const del = document.createElement('button');
          del.type = 'button';
          del.className = 'luc-lib-del';
          del.textContent = '\u5220\u9664';
          del.addEventListener('click', function () { removeEntry(mode, entry); });
          row.appendChild(del);
          body.appendChild(row);
        });
        if (!list.length) {
          const empty = document.createElement('div');
          empty.className = 'luc-lib-empty';
          empty.textContent = '\u6682\u65e0\u5185\u5bb9';
          body.appendChild(empty);
        }
        addBtn.textContent = mode === 'bg' ? '\uFF0B \u6dfb\u52a0\u58c1\u7eb8\u89c6\u9891' : '\uFF0B \u6dfb\u52a0\u5934\u50cf\u56fe\u7247';
        input.accept = mode === 'bg' ? 'video/mp4,video/webm' : 'image/png,image/jpeg,image/webp,image/gif';
      }
      tabBg.addEventListener('click', function () { mode = 'bg'; render(); });
      tabFace.addEventListener('click', function () { mode = 'face'; render(); });
      close.addEventListener('click', function () { mask.remove(); });
      mask.addEventListener('click', function (event) { if (event.target === mask) mask.remove(); });
      addBtn.addEventListener('click', function () { input.value = ''; input.click(); });
      input.addEventListener('change', function () {
        const file = input.files && input.files[0];
        if (!file) return;
        const kind = mode;
        const ok = kind === 'bg' ? /^video\/(mp4|webm)$/.test(file.type) : /^image\//.test(file.type);
        if (!ok) { window.alert(kind === 'bg' ? '\u8bf7\u9009\u62e9 mp4 \u6216 webm \u89c6\u9891' : '\u8bf7\u9009\u62e9\u56fe\u7247\u6587\u4ef6'); return; }
        addBtn.disabled = true;
        addBtn.textContent = '\u4e0a\u4f20\u4e2d\u2026';
        fetch('/lucia-theme/library/upload?kind=' + kind + '&label=' + encodeURIComponent(file.name.replace(/\.[^.]+$/, '')), {
          method: 'POST',
          headers: { 'Content-Type': file.type || 'application/octet-stream' },
          body: file,
        }).then(function (r) { return r.json(); })
          .then(function (json) { if (!json || json.ok === false) throw new Error('upload'); window.location.reload(); })
          .catch(function () { addBtn.disabled = false; addBtn.textContent = '\u4e0a\u4f20\u5931\u8d25\uff0c\u91cd\u8bd5'; });
      });
      render();
    }
    function glassModeLabel(mode) {
      return mode === 'liquid' ? '誓约玻璃' : '玫瑰笺';
    }
    /* Inject a displacement filter so backdrop-filter gets a real refraction, not just blur. */
    function ensureLiquidFilter() {
      if (typeof document === 'undefined') return;
      const roots = [document];
      const cards = document.querySelectorAll('.luc-pan, .luc-win, [data-composer-card], [data-composer-seat] [class*="_card"]');
      for (let i = 0; i < cards.length; i += 1) {
        const r = cards[i].getRootNode ? cards[i].getRootNode() : null;
        if (r && r !== document && r.host && roots.indexOf(r) === -1) roots.push(r);
      }
      roots.forEach(function (root) {
        const host = root === document ? (document.body || document.documentElement) : root;
        if (!host || !host.querySelector || host.querySelector('#luc-liquid-svg')) return;
        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.id = 'luc-liquid-svg';
        svg.setAttribute('width', '0'); svg.setAttribute('height', '0'); svg.setAttribute('aria-hidden', 'true');
        svg.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden;pointer-events:none';
        svg.innerHTML = '<filter id="luc-liquid" x="-5%" y="-5%" width="110%" height="110%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency="0.008 0.012" numOctaves="2" seed="7" result="n"/><feGaussianBlur in="n" stdDeviation="1.2" result="s"/><feDisplacementMap in="SourceGraphic" in2="s" scale="26" xChannelSelector="R" yChannelSelector="G"/></filter>';
        host.appendChild(svg);
      });
    }
    /* Inline-style the composer card (works even if CSS selector scoping differs in a release). */
    function mountComposerLook() {
      if (typeof document === 'undefined') return;
      const paint = function () {
        const cards = [];
        const edits = document.querySelectorAll('[contenteditable="true"], textarea');
        for (let i = 0; i < edits.length; i += 1) {
          const ed = edits[i];
          const card = ed.closest ? ed.closest('[data-composer-card], [class*="_card"]') : null;
          if (card && cards.indexOf(card) === -1) cards.push(card);
        }
        const glassMode = (document.body.getAttribute('data-luc-glass') || '');
        const liquid = glassMode === 'liquid';
        ensureLiquidFilter();
        cards.forEach(function (card) {
          /* Keep the clear Aemeath surface, but use Lucia's light ink: the deep-red
             wallpapers put the translucent glass over a much darker backdrop than
             Aemeath, where dark text would lose contrast. */
          const ink = '#FFE1E6';
          const caret = '#E8B4B0';
          const placeholder = liquid ? 'rgba(255,225,230,.72)' : 'rgba(255,225,230,.58)';
          card.style.setProperty('color', ink, 'important');
          card.style.setProperty('caret-color', caret, 'important');
          if (liquid) {
            /* Same clear, refractive liquid-glass recipe as Aemeath 1.9.16, not a dark wine tint. */
            card.style.setProperty('background', 'linear-gradient(150deg,rgba(255,255,255,.14),rgba(255,255,255,.03) 45%,rgba(190,235,255,.08))', 'important');
            card.style.setProperty('border', '1px solid rgba(255,255,255,.65)', 'important');
            card.style.setProperty('border-radius', '22px', 'important');
            card.style.setProperty('box-shadow', 'inset 0 1px 1px rgba(255,255,255,.9), inset 0 -2px 8px rgba(120,160,220,.35), inset 3px 0 8px rgba(255,255,255,.3), inset -3px 0 8px rgba(143,220,240,.3), 0 18px 46px -22px rgba(10,20,40,.6), 0 0 32px -14px rgba(255,255,255,.85)', 'important');
            card.style.setProperty('backdrop-filter', 'url(#luc-liquid) blur(0.9px) saturate(165%)', 'important');
            card.style.setProperty('-webkit-backdrop-filter', 'url(#luc-liquid) blur(0.9px) saturate(165%)', 'important');
          } else {
            card.style.setProperty('background', '#3A1B22', 'important');
            card.style.setProperty('border', '1px solid rgba(216,165,160,.35)', 'important');
            card.style.setProperty('border-radius', '20px', 'important');
            card.style.setProperty('box-shadow', '0 18px 42px -24px rgba(0,0,0,.92), 0 0 26px -18px rgba(201,79,92,.55), inset 0 1px 0 rgba(255,225,230,.07)', 'important');
            card.style.setProperty('backdrop-filter', 'blur(16px) saturate(120%)', 'important');
            card.style.setProperty('-webkit-backdrop-filter', 'blur(16px) saturate(120%)', 'important');
          }
          const phs = card.querySelectorAll('[class*="_placeholder"]');
          for (let j = 0; j < phs.length; j += 1) {
            phs[j].style.setProperty('color', placeholder, 'important');
            phs[j].style.setProperty('-webkit-text-fill-color', placeholder, 'important');
          }
          const eds = card.querySelectorAll('[contenteditable="true"], textarea');
          for (let k = 0; k < eds.length; k += 1) {
            eds[k].style.setProperty('color', ink, 'important');
            eds[k].style.setProperty('-webkit-text-fill-color', ink, 'important');
          }
          const btns = card.querySelectorAll('button');
          for (let b = 0; b < btns.length; b += 1) {
            const btn = btns[b];
            const cls = String(btn.className || '');
            if (cls.indexOf('_primary') !== -1) {
              /* Even in liquid-glass mode, the send key keeps Lucia's rose-gold/crimson
                 gradient instead of importing Aemeath's pink-violet-cyan button. */
              btn.style.setProperty('background', 'linear-gradient(135deg,#D26470 0%,#C94F5C 45%,#8E2D3B 100%)', 'important');
              btn.style.setProperty('color', '#FFE1E6', 'important');
              btn.style.setProperty('border', '0', 'important');
              btn.style.setProperty('border-radius', '999px', 'important');
              btn.style.setProperty('box-shadow', '0 8px 22px -10px rgba(201,79,92,.65)', 'important');
            } else {
              btn.style.setProperty('background', liquid ? 'rgba(255,255,255,.45)' : 'rgba(58,27,34,.72)', 'important');
              btn.style.setProperty('color', liquid ? '#3a1f33' : '#E8B4B0', 'important');
              btn.style.setProperty('border', liquid
                ? '1px solid rgba(255,255,255,.65)'
                : '1px solid rgba(216,165,160,.28)', 'important');
              btn.style.setProperty('border-radius', cls.indexOf('_add') !== -1 ? '999px' : '10px', 'important');
            }
          }
        });
      };
      paint();
      if (mountComposerLook.timer) clearInterval(mountComposerLook.timer);
      mountComposerLook.timer = setInterval(paint, 500);
    }
    function mountSideDeco() {
      if (typeof document === 'undefined') return;

      const ensure = function () {
        const root = document.querySelector('.wtg9ga_root');
        if (!root) return;
        let deco = root.querySelector('.luc-side-deco');
        if (!deco) {
          deco = document.createElement('div');
          deco.className = 'luc-side-deco';
          root.appendChild(deco);
        }
        /*
         * Rebuild the contents when they are not exactly what this version wants: an older mount
         * (or a hot-reloaded bundle) can leave stale children behind, and a foreign node survives
         * React re-renders, so "already exists" is not "already correct".
         */
      const HEART = '<span class="luc-side-verse">我会记得你，<br>直到红莲熄灭的那一天<br><span class="luc-side-attrib">—— 露西亚</span></span>';

        let fig = root.querySelector('img.luc-side-figure');
        if (!fig) {
          fig = document.createElement('img');
          fig.className = 'luc-side-figure';
          fig.src = '/lucia-theme/side-figure.png?v=2';
          fig.alt = '';
          fig.setAttribute('aria-hidden', 'true');
          root.insertBefore(fig, root.firstChild);
        }
        /* Scrim between the portrait and the sidebar content: it blends the
           supplied white-page illustration into the wine column without
           painting over the workspace list or the brand row. */
        let scrim = root.querySelector('.luc-side-scrim');
        if (!scrim) {
          scrim = document.createElement('div');
          scrim.className = 'luc-side-scrim';
          scrim.setAttribute('aria-hidden', 'true');
          root.insertBefore(scrim, fig.nextSibling);
        }

        /* Sweep up any emblem node left behind by an earlier build — the feature is gone. */
        const stale = root.querySelectorAll('.luc-heart');
        for (let i = 0; i < stale.length; i += 1) stale[i].remove();

        const clean = deco.querySelector('.luc-side-verse') && deco.querySelector('.luc-wall-btn') && deco.querySelector('.luc-glass-btn') && deco.querySelector('.luc-lib-btn') && deco.children.length === 4;
        if (!clean) deco.innerHTML = HEART;
        let wall = deco.querySelector('.luc-wall-btn');
        if (!wall) {
          wall = document.createElement('button');
          wall.type = 'button';
          wall.className = 'luc-wall-btn';
          wall.textContent = '\u25C8';
          wall.setAttribute('aria-label', '切换壁纸');
          wall.addEventListener('click', function () {
            const current = Math.max(1, Math.min(SCENE_LIST.length, Number(lookState.scene) || 1));
            const next = current >= SCENE_LIST.length ? 1 : current + 1;
            const nextLook = Object.assign({}, lookState, { scene: next });
            lookState = nextLook;
            saveLook(nextLook);
            applyLook(nextLook);
            wall.title = '切换壁纸（当前：' + ((SCENE_LIST[next - 1] || {}).label || '') + '）';
          });
          deco.appendChild(wall);
        }
        let glass = deco.querySelector('.luc-glass-btn');
        if (!glass) {
          glass = document.createElement('button');
          glass.type = 'button';
          glass.className = 'luc-wall-btn luc-glass-btn';
          glass.textContent = '\u25D0';
          glass.setAttribute('aria-label', '\u5207\u6362\u5361\u7247\u6837\u5f0f\uff08玫瑰笺/誓约玻璃\uff09');
          glass.addEventListener('click', function (event) {
            event.stopPropagation();
            const current = document.body.getAttribute('data-luc-glass') || '';
            const next = current === 'white' ? 'liquid' : 'white';
            document.body.setAttribute('data-luc-glass', next);
            try { window.localStorage.setItem('luc-glass-style', next); } catch (error) {}
            glass.title = '\u5f53\u524d\uff1a' + glassModeLabel(next) + '\uff08\u70b9\u51fb\u5207\u6362\uff1a玫瑰笺 \u2194 誓约玻璃\uff09';
          });
          deco.appendChild(glass);
        }
        let libBtn = deco.querySelector('.luc-lib-btn');
        if (!libBtn) {
          libBtn = document.createElement('button');
          libBtn.type = 'button';
          libBtn.className = 'luc-wall-btn luc-lib-btn';
          libBtn.textContent = '\uFF0B';
          libBtn.setAttribute('aria-label', '\u7ba1\u7406\u58c1\u7eb8\u4e0e\u5934\u50cf');
          libBtn.title = '\u7ba1\u7406\u58c1\u7eb8\u4e0e\u5934\u50cf';
          libBtn.addEventListener('click', function (event) { event.stopPropagation(); openLibraryPanel(); });
          deco.appendChild(libBtn);
        }
        /* Inline positions: keep the three buttons side by side even where the stylesheet scope differs. */
        wall.style.left = '14px'; wall.style.bottom = '96px';
        glass.style.left = '46px'; glass.style.bottom = '96px';
        libBtn.style.left = '78px'; libBtn.style.bottom = '96px';
        try {
          const saved = window.localStorage.getItem('luc-glass-style');
          const wanted = saved === 'liquid' ? 'liquid' : 'white';
          document.body.setAttribute('data-luc-glass', wanted);
          glass.title = '\u5f53\u524d\uff1a' + glassModeLabel(wanted) + '\uff08\u70b9\u51fb\u5207\u6362\uff1a玫瑰笺 \u2194 誓约玻璃\uff09';
        } catch (error) {}
                const wallScene = Math.max(1, Math.min(SCENE_LIST.length, Number(lookState.scene) || 1));
        wall.title = '切换壁纸（当前：' + ((SCENE_LIST[wallScene - 1] || {}).label || '') + '）';
      };

      ensure();
      if (mountSideDeco.timer) clearInterval(mountSideDeco.timer);
      mountSideDeco.timer = setInterval(ensure, 4000);
    }

    const BLOCKS = 14;

    /** Whole tokens from ten up, one decimal below — same shape as the host's speed figure. */
    function speedText(tokens, ms) {
      if (!(ms > 0)) return null;
      const tps = Math.max(0, tokens / (ms / 1000));
      return tps >= 10 ? String(Math.round(tps)) : String(Math.round(tps * 10) / 10);
    }

    /** Cache-read share of billed prompt tokens; never rounds a partial hit up to 100. */
    function cacheHitText(usage) {
      if (!usage) return null;
      const read = usage.cacheReadTokens;
      const total = (usage.uncachedInputTokens || 0) + (read || 0) + (usage.cacheWriteTokens || 0);
      if (read === undefined || total <= 0) return null;
      if (read >= total) return '100';
      const exact = (read * 100) / total;
      const rounded = Math.round(exact);
      if (rounded < 100) return String(rounded);
      return (Math.floor(exact * 10) / 10).toFixed(1);
    }

    /** Occupancy of the next request's prompt against the route's context window. */
    function contextPercent(pressure) {
      if (!pressure) return null;
      const used = pressure.projectedTokens !== undefined ? pressure.projectedTokens : pressure.pressureTokens;
      const window = pressure.contextWindow;
      if (used === undefined || !(window > 0)) return null;
      return Math.min(100, Math.round((used / window) * 100));
    }

    /* ---- left tile: calendar + weather ------------------------------------------------ */
    const WEEK_NAMES = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
    const WEEK_COLS = ['一', '二', '三', '四', '五', '六', '日'];
    /* WMO weather code → short Chinese label + one monochrome glyph (no emoji, keeps the pixel feel). */
    const WEATHER_LOOK = [
      [[0], '晴', '\u2600'],
      [[1], '少云', '\u2600'],
      [[2], '多云', '\u2601'],
      [[3], '阴', '\u2601'],
      [[45, 48], '雾', '\u2248'],
      [[51, 53, 55, 56, 57], '毛毛雨', '\u2602'],
      [[61, 63, 65, 66, 67], '雨', '\u2602'],
      [[80, 81, 82], '阵雨', '\u2602'],
      [[71, 73, 75, 77, 85, 86], '雪', '\u2744'],
      [[95, 96, 99], '雷雨', '\u26a1'],
    ];
    function weatherLook(code) {
      for (let index = 0; index < WEATHER_LOOK.length; index += 1) {
        if (WEATHER_LOOK[index][0].indexOf(code) >= 0) {
          return { text: WEATHER_LOOK[index][1], glyph: WEATHER_LOOK[index][2] };
        }
      }
      return { text: '\u2014', glyph: '\u00b7' };
    }

    /* Monday-first month grid: leading/trailing cells belong to the neighbouring months. */
    function monthCells(now) {
      const year = now.getFullYear();
      const month = now.getMonth();
      const offset = (new Date(year, month, 1).getDay() + 6) % 7;
      const days = new Date(year, month + 1, 0).getDate();
      const cells = [];
      for (let back = offset; back > 0; back -= 1) {
        cells.push({ key: 'p' + back, day: new Date(year, month, 1 - back).getDate(), out: true });
      }
      for (let day = 1; day <= days; day += 1) {
        cells.push({ key: 'c' + day, day: day, now: day === now.getDate() });
      }
      for (let next = 1; cells.length % 7 !== 0; next += 1) {
        cells.push({ key: 'n' + next, day: next, out: true });
      }
      return cells;
    }

    function SideCalendar(props) {
      const tileHeight = props && props.height;
      const nowState = React.useState(function () {
        return new Date();
      });
      const now = nowState[0];
      const setNow = nowState[1];
      const weatherState = React.useState(null);
      const weather = weatherState[0];
      const setWeather = weatherState[1];

      /* The tile is a clock as well as a date: re-render twice a minute so the day rolls over. */
      React.useEffect(function () {
        const timer = window.setInterval(function () {
          setNow(new Date());
        }, 30000);
        return function () {
          window.clearInterval(timer);
        };
      }, []);

      React.useEffect(function () {
        let alive = true;
        let timer = 0;
        let failures = 0;
        /*
         * Cold boot races the Host's route registration, and the first upstream pull can fail on a
         * flaky network — both leave the tile on `--` for a full minute if the retry is flat. Retry
         * fast while the failure count is small, then settle to the lazy pace.
         */
        const RETRY = [4000, 8000, 15000, 30000, 60000];
        function schedule() {
          window.clearTimeout(timer);
          timer = window.setTimeout(pull, failures > 0 ? RETRY[Math.min(failures - 1, RETRY.length - 1)] : 600000);
        }
        function pull() {
          fetch('/lucia-theme/weather', { cache: 'no-store' })
            .then(function (response) {
              return response.ok ? response.json() : null;
            })
            .then(function (json) {
              if (!alive) return;
              if (json && json.ok !== false) {
                failures = 0;
                setWeather(json);
              } else {
                failures += 1;
              }
            })
            .catch(function () {
              failures += 1;
            })
            .then(function () {
              if (!alive) return;
              schedule();
            });
        }
        /* Coming back to the window is a free chance to refresh without waiting for the timer. */
        function onVisible() {
          if (document.hidden) return;
          failures = 0;
          window.clearTimeout(timer);
          pull();
        }
        document.addEventListener('visibilitychange', onVisible);
        pull();
        return function () {
          alive = false;
          window.clearTimeout(timer);
          document.removeEventListener('visibilitychange', onVisible);
        };
      }, []);

      const look = weatherLook(weather ? weather.code : -1);
      const temperature =
        weather && typeof weather.temperature === 'number' ? weather.temperature + '\u2103' : '--';
      const city = (weather && weather.city) || '空中花园';

      /*
       * The grid is clipped to the card's height, and today is usually not on the first row:
       * centre the highlighted cell once per month, and again when the tile height settles.
       */
      const scrollRef = React.useRef(null);
      React.useEffect(
        function () {
          const box = scrollRef.current;
          if (!box) return;
          const cell = box.querySelector('.luc-cal-grid i.now');
          if (!cell) return;
          const offset = cell.getBoundingClientRect().top - box.getBoundingClientRect().top;
          box.scrollTop = Math.max(
            0,
            box.scrollTop + offset - box.clientHeight / 2 + cell.offsetHeight / 2,
          );
        },
        [tileHeight, now.getFullYear(), now.getMonth()],
      );

      const dayRatio = Math.round(((now.getHours() * 60 + now.getMinutes()) / 1440) * 1000) / 10;

      return h(
        'div',
        { className: 'luc-pan' },
        h(
          'div',
          { className: 'luc-pan-bar' },
          h('i', { className: 'luc-pan-dot' }),
          '时间 · 天气',
        ),
        h(
          'div',
          { className: 'luc-pan-body' },
          h(
            'div',
            { className: 'luc-clock' },
            String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0'),
          ),
          h(
            'div',
            { className: 'luc-clock-date' },
            now.getFullYear() + ' 年 ' + (now.getMonth() + 1) + ' 月 ' + WEEK_NAMES[now.getDay()] + ' · ' + String(now.getDate()).padStart(2, '0'),
          ),
          h(
            'div',
            { className: 'luc-daybar' },
            h('i', { style: { width: dayRatio + '%' } }),
          ),
          h(
            'div',
            { className: 'luc-wx' },
            h('span', { className: 'luc-wx-ico' }, look.glyph),
            h('b', { className: 'luc-wx-temp' }, temperature),
            h(
              'span',
              { className: 'luc-wx-txt' },
              h('b', null, look.text),
              h('i', null, city),
            ),
          ),
        ),
      );
    }

    /* ---- right tile: system monitor ------------------------------------------------ */
    /* MiB → GiB, one decimal: the footer only has room for four characters per number. */
    function gib(megabytes) {
      return (Number(megabytes) / 1024).toFixed(1);
    }

    /* Right dock card: the nine rotating Lucia lines, sized like the old monitor card. */
    function SideMonitor() {
      const quoteState = React.useState(0);
      const index = quoteState[0];
      const setIndex = quoteState[1];

      React.useEffect(function () {
        const timer = setInterval(function () {
          setIndex(function (value) { return (value + 1) % LUCIA_IDLE_LINES.length; });
        }, 8000);
        return function () { clearInterval(timer); };
      }, []);

      return h(
        'div', 
        { className: 'luc-pan is-mon luc-quote-pan' },
        h(
          'div', 
          { className: 'luc-pan-bar' },
          h('i', { className: 'luc-pan-dot' }),
          '露西亚 · 誓言',
        ),
        h(
          'div', 
          { className: 'luc-pan-body' },
          h('div', { className: 'luc-quote', key: index }, h('p', null, LUCIA_IDLE_LINES[index])),
          h('div', { className: 'luc-quote-by' }, '—— 露西亚'),
          h(
            'div', 
            { className: 'luc-quote-dots' },
            LUCIA_IDLE_LINES.map(function (line, i) {
              return h('i', { key: i, className: i === index ? 'on' : '' });
            }),
          ),
        ),
      );
    }


    function DockCard(props) {
      const useProjection = props.useProjection;
      const stats = useProjection('sessionStats');
      const usage = useProjection('tokenUsage');
      const pressure = useProjection('contextPressure');

      /*
       * Agent state for the title-bar plate. All three hooks come from the dock slot's standard
       * props; every selector is defensive because these snapshots are host-owned shapes.
       */
      const sessionId = props.sessionId;
      const useSessions = props.useSessions;
      const useSessionStatus = props.useSessionStatus;
      const useChat = props.useChat;
      const running = useSessions
        ? useSessions(function (snapshot) {
            if (!sessionId || !snapshot || !snapshot.byId) return false;
            const entry = snapshot.byId[sessionId];
            return !!(entry && entry.running);
          })
        : false;
      const pending = useSessionStatus
        ? useSessionStatus(function (snapshot) {
            if (!sessionId || !snapshot || typeof snapshot.get !== 'function') return false;
            const entry = snapshot.get(sessionId);
            return !!(entry && entry.pendingInteraction);
          })
        : false;
      const failed = useChat
        ? useChat(function (chat) {
            const nodes = chat && chat.legacy && chat.legacy.nodes;
            if (!nodes || nodes.length === 0) return false;
            const last = nodes[nodes.length - 1];
            return !!(last && last.kind === 'turn-error');
          })
        : false;

      React.useEffect(
        function () {
          try {
            reportSessionState({ running: !!running, pending: !!pending, error: !!failed });
          } catch (error) {
            /* a host shape change must not break the card */
          }
        },
        [running, pending, failed],
      );

      /*
       * Portrait cycling. `face` is the persisted index; `emi` holds the interference class for
       * the length of the burst; `ripple` is where the click landed so the rings start there.
       * One swap at a time — a second click during the 560ms burst is dropped.
       */
      const faceState = React.useState(loadFaceIndex);
      const face = faceState[0];
      const setFace = faceState[1];
      const emiState = React.useState(false);
      const emi = emiState[0];
      const setEmi = emiState[1];
      const rippleState = React.useState({ x: 50, y: 50 });
      const ripple = rippleState[0];
      const setRipple = rippleState[1];
      const swapRef = React.useRef(null);

      React.useEffect(function () {
        return function () {
          const swap = swapRef.current;
          if (!swap) return;
          window.clearTimeout(swap.at);
          window.clearTimeout(swap.off);
          swapRef.current = null;
        };
      }, []);

      function cycleFace(event) {
        if (swapRef.current) return;
        let x = 50;
        let y = 50;
        const target = event && event.currentTarget;
        if (target && typeof target.getBoundingClientRect === 'function' && typeof event.clientX === 'number') {
          const rect = target.getBoundingClientRect();
          if (rect.width > 0 && rect.height > 0) {
            x = Math.max(12, Math.min(88, ((event.clientX - rect.left) / rect.width) * 100));
            y = Math.max(12, Math.min(88, ((event.clientY - rect.top) / rect.height) * 100));
          }
        }
        setRipple({ x: x, y: y });
        setEmi(true);
        swapRef.current = {
          /* swap under the brightest frame of the tear */
          at: window.setTimeout(function () {
            const next = (face + 1) % FACE_LIST.length;
            setFace(next);
            try {
              window.localStorage.setItem(FACE_KEY, String(next));
            } catch (error) {
              /* storage is optional */
            }
          }, 150),
          off: window.setTimeout(function () {
            setEmi(false);
            swapRef.current = null;
          }, 560),
        };
      }

      function faceKeyDown(event) {
        if (event.key !== 'Enter' && event.key !== ' ' && event.key !== 'Spacebar') return;
        event.preventDefault();
        cycleFace(null);
      }

      const speed = stats ? speedText(stats.decodeTokens || 0, stats.decodeMs || 0) : null;
      const hit = cacheHitText(usage);
      const percent = contextPercent(pressure);
      const filled = percent === null ? 0 : Math.round((percent / 100) * BLOCKS);

      const cells = [];
      for (let index = 0; index < BLOCKS; index += 1) {
        cells.push(h('i', { key: index, className: index < filled ? 'on' : undefined }));
      }

      /*
       * Width gate for the side tiles. The dock itself is content-sized, so the reading has to come
       * from the composer row above it (`[data-composer-dock]`'s parent) — that element is as wide
       * as the column, which is exactly the room the row can use.
       */
      const dockRef = React.useRef(null);
      const tightState = React.useState(false);
      const tight = tightState[0];
      const setTight = tightState[1];
      React.useEffect(function () {
        const element = dockRef.current;
        if (!element || typeof ResizeObserver !== 'function') return undefined;
        const seat = typeof element.closest === 'function' ? element.closest('[data-composer-dock]') : null;
        const target = (seat && seat.parentElement) || element.parentElement;
        if (!target) return undefined;
        const measure = function () {
          const width = target.clientWidth || 0;
          setTight(width > 0 && width < 960);
        };
        measure();
        const observer = new ResizeObserver(measure);
        observer.observe(target);
        return function () {
          observer.disconnect();
        };
      }, []);

      /*
       * Presence for the name row: the browser's own link state is the only offline signal the
       * page has, so listen to `online` / `offline` and keep it in state.
       */
      const linkState = React.useState(function () {
        return typeof navigator === 'undefined' || navigator.onLine !== false;
      });
      const online = linkState[0];
      const setOnline = linkState[1];
      React.useEffect(function () {
        const sync = function () {
          setOnline(typeof navigator === 'undefined' || navigator.onLine !== false);
        };
        window.addEventListener('online', sync);
        window.addEventListener('offline', sync);
        sync();
        return function () {
          window.removeEventListener('online', sync);
          window.removeEventListener('offline', sync);
        };
      }, []);

      /* Working beats everything, then the link state decides between online and lost. */
      const presence = running ? 'busy' : online ? 'online' : 'offline';
      const PRESENCE_TEXT = { online: '在线中', offline: '已断线', busy: '干活中' };

      /* Persona switch, mirrored from the single look state so the dial key always tells the truth. */
      const personaState = React.useState(lookState.persona === true);
      const personaOn = personaState[0];
      const setPersonaOn = personaState[1];
      React.useEffect(function () {
        const listener = function (look) {
          setPersonaOn(look.persona === true);
        };
        lookSubscribers.add(listener);
        setPersonaOn(lookState.persona === true);
        return function () {
          lookSubscribers.delete(listener);
        };
      }, []);

      /*
       * Tile height follows the XP card. Measuring the card instead of hard-coding a number keeps
       * the three panels flush if the card's content (fonts, stats line) ever changes.
       */
      const cardRef = React.useRef(null);
      const tileState = React.useState(0);
      const tileH = tileState[0];
      const setTileH = tileState[1];
      React.useEffect(function () {
        const element = cardRef.current;
        if (!element || typeof ResizeObserver !== 'function') return undefined;
        const measure = function () {
          const height = Math.round(element.getBoundingClientRect().height);
          if (height > 0) setTileH(height);
        };
        measure();
        const observer = new ResizeObserver(measure);
        observer.observe(element);
        return function () {
          observer.disconnect();
        };
      }, []);

      return h(
        'div',
        {
          className: tight ? 'luc-dock is-tight' : 'luc-dock',
          ref: dockRef,
          style: tileH > 0 ? { '--luc-tile-h': tileH + 'px' } : undefined,
        },
        h(Style),
        h(SideCalendar, { height: tileH }),
        h(
          'div',
          { className: 'luc-win', role: 'group', 'aria-label': '露西亚 - 誓焰终端', ref: cardRef },
          h(
            'div',
            { className: 'luc-bar' },
            h('span', { className: 'luc-title' }, '露西亚' + ' - 誓焰终端'),
          ),
          h(
            'div',
            { className: 'luc-body' },
            h(
              'div',
              {
                className: emi ? 'luc-well is-emi' : 'luc-well',
                role: 'button',
                tabIndex: 0,
                title: '点击切换形象',
                'aria-label': '切换露西亚形象',
                onClick: cycleFace,
                onKeyDown: faceKeyDown,
              },
              h('span', { className: 'luc-fallback' }, '沐'),
              h('img', { className: 'luc-shot', src: facesFor()[face], alt: '', draggable: false }),
              h('span', { className: 'luc-scan' }),
              h('span', { className: 'luc-emi' }),
              h('span', {
                className: 'luc-ripple',
                style: { left: ripple.x + '%', top: ripple.y + '%' },
              }),
              h('span', {
                className: 'luc-ripple luc-ripple-b',
                style: { left: ripple.x + '%', top: ripple.y + '%' },
              }),
            ),
            h(
              'div',
              { className: 'luc-meta' },
              h('div', { className: 'luc-name' },
                h('i', { className: 'luc-led is-' + presence }),
                '露西亚 \u2014 ' + PRESENCE_TEXT[presence],
              ),
              h('div', { className: 'luc-id' }, '我会记得你，直到红莲熄灭的那一天。'),
              h(
                'button',
                {
                  type: 'button',
                  className: personaOn ? 'luc-dial is-on' : 'luc-dial',
                  title: personaOn ? '正在与露西亚共鸣（点击结束）' : (dialVerb() + '（开启角色扮演）'),
                  onClick: function (event) {
                    event.stopPropagation();
                    try {
                      togglePersona();
                    } catch (error) {
                      console.warn('[lucia-theme] persona toggle failed:', error);
                    }
                  },
                },
                personaOn ? '正在与露西亚共鸣' : dialVerb(),
              ),
              h(
                'div',
                { className: 'luc-stats' },
                h('b', null, speed === null ? '--' : speed),
                ' tok/s',
                h('span', { className: 'luc-sep' }, '\u00b7'),
                '缓存命中 ',
                h('b', null, hit === null ? '--' : hit + '%'),
              ),
              /*
               * The dial key. The lore's empty number lives on the button instead of in the
               * composer: typing a code into a Lexical editor cannot be removed reliably from
               * outside, so the shortcut is a click — explicit, visible, and impossible to misfire.
               */
              h(
                'div',
                { className: 'luc-ctx' },
                '上下文',
                h('div', { className: 'luc-track' }, h('i', { style: { width: (percent === null ? 0 : Math.max(0, Math.min(100, percent))) + '%' } })),
                h('span', { className: 'luc-pct' }, percent === null ? '--' : percent + '%'),
              ),
            ),
          ),
        ),
        /* Right tile: CPU / memory / GPU, polled from the host sampler. */
        h(SideMonitor),
      );
    }

    function BrandMark(props) {
      const size = props && typeof props.size === 'number' ? props.size : 24;
      return h(
        'span',
        { className: 'luc-mark', style: { width: size, height: size } },
        h(Style),
        h('img', { className: 'luc-mark-img', src: MARK, alt: '', draggable: false }),
        h('i', { className: 'luc-mark-led' }),
      );
    }

    function BrandName() {
      return h(
        'span',
        { className: 'luc-brand-row' },
        h('img', { className: 'luc-brand-word-img', src: BRAND, alt: 'Lucia', draggable: false }),
        h('span', { className: 'luc-harness' }, 'GRAY RAVEN'),
      );
    }

    /* ---- billion-context (ACP): the plugin ships no client page, so this shell draws one ---- */
    const ACP_CSS = `
.luc-acp{margin-top:22px;padding:14px 16px 16px;border-radius:16px;
 background:linear-gradient(180deg,rgba(255,255,255,.88),rgba(253,241,247,.8));
 border:1px solid rgba(242,169,206,.5);box-shadow:0 6px 18px rgba(180,120,160,.12);
 font-family:"Microsoft YaHei","MS YaHei","PingFang SC",Tahoma,sans-serif;color:#3a1f33;box-sizing:border-box}
.luc-acp *{box-sizing:border-box}
.luc-acp-head{display:flex;align-items:center;gap:8px;margin:0 0 4px}
.luc-acp-title{font-size:14px;font-weight:700;letter-spacing:.02em}
.luc-acp-tag{font-size:10px;padding:1px 7px;border-radius:999px;background:rgba(201,166,240,.22);
 color:#6b4a86;border:1px solid rgba(201,166,240,.5)}
.luc-acp-sub{font-size:11.5px;line-height:1.65;color:#7d5f76;margin:0 0 10px}
.luc-acp-row{display:grid;grid-template-columns:112px minmax(0,1fr) 56px;align-items:center;gap:10px;
 padding:8px 0;border-top:1px dashed rgba(242,169,206,.4)}
.luc-acp-row:first-of-type{border-top:0}
.luc-acp-label{font-size:12.5px;color:#3a1f33}
.luc-acp-val{font-size:12px;color:#7d5f76;text-align:right;font-variant-numeric:tabular-nums}
.luc-acp input[type=range]{width:100%;accent-color:#e58fbd;height:18px;cursor:pointer}
.luc-acp input[type=number]{width:100%;height:30px;border-radius:9px;border:1px solid rgba(242,169,206,.55);
 background:#fff;padding:0 9px;font-size:12.5px;color:#3a1f33;font-family:inherit}
.luc-acp input[type=number]:focus{outline:2px solid rgba(242,169,206,.55);outline-offset:1px}
.luc-acp-check{display:flex;align-items:center;gap:7px;font-size:12.5px;color:#3a1f33}
.luc-acp-check input{accent-color:#e58fbd;width:15px;height:15px;cursor:pointer}
.luc-acp-actions{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:12px}
.luc-acp-btn{height:30px;padding:0 14px;border-radius:999px;border:1px solid rgba(242,169,206,.7);
 background:rgba(255,255,255,.85);color:#8a4f74;font-size:12.5px;cursor:pointer;font-family:inherit}
.luc-acp-btn:hover{background:#fff}
.luc-acp-btn.is-primary{background:linear-gradient(90deg,#f2a9ce,#c9a6f0);border-color:transparent;color:#fff;font-weight:700}
.luc-acp-btn[disabled]{opacity:.55;cursor:default}
.luc-acp-note{margin:8px 0 0;font-size:11px;color:#7d5f76;line-height:1.65}
`;

    /** Percent (0..1 on the wire) → the integer the sliders show. */
    function acpPct(value, fallback) {
      const n = Number(value);
      return Math.round((Number.isFinite(n) ? n : fallback) * 100);
    }

    /** Wire value → the editable draft. Missing keys fall back to the engine defaults. */
    function acpDraft(value) {
      const v = value || {};
      const limit = Number(v.modelContextLimit);
      return {
        max: acpPct(v.nudgeMaxContextLimitPct, 0.7),
        emergency: acpPct(v.nudgeEmergencyThresholdPct, 0.85),
        min: acpPct(v.nudgeMinContextLimitPct, 0.45),
        limit: Number.isFinite(limit) && limit > 0 ? String(limit) : '',
        autoWindow: v.autoModelContextLimit !== false,
        autoNudge: v.autoNudge !== false,
      };
    }

    /**
     * The panel billion-context never shipped: its six `.volatile()` knobs live in the host settings
     * service, but no client registered a page for them. GET/POST ride the theme's own Host route,
     * which writes through `settings.update` — the same path `/acp-prune config` uses.
     */
    function AcpCard() {
      const [info, setInfo] = React.useState(null);
      const [draft, setDraft] = React.useState(null);
      const [msg, setMsg] = React.useState('');
      const [busy, setBusy] = React.useState(false);

      React.useEffect(function () {
        let alive = true;
        fetch('/lucia-theme/acp-config', { cache: 'no-store' })
          .then(function (response) {
            return response.ok ? response.json() : null;
          })
          .then(function (json) {
            if (!alive || !json) return;
            setInfo(json);
            if (json.ok) setDraft(acpDraft(json.value));
          })
          .catch(function () {
            /* Host half without the route (older build): the card simply stays invisible. */
          });
        return function () {
          alive = false;
        };
      }, []);

      function send(payload) {
        if (busy) return;
        setBusy(true);
        setMsg('写入中…');
        fetch('/lucia-theme/acp-config', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(Object.assign({ revision: info ? info.revision : undefined }, payload)),
        })
          .then(function (response) {
            return response.json();
          })
          .then(function (json) {
            setBusy(false);
            if (json && json.ok) {
              setInfo(json);
              setDraft(acpDraft(json.value));
              setMsg('已写入：下一条消息起生效');
            } else {
              setMsg('写入失败：' + ((json && (json.reason || json.error)) || '无响应'));
            }
          })
          .catch(function (error) {
            setBusy(false);
            setMsg('写入失败：' + String((error && error.message) || error));
          });
      }

      function save() {
        if (!draft) return;
        const patch = {
          nudgeMaxContextLimitPct: draft.max / 100,
          nudgeEmergencyThresholdPct: draft.emergency / 100,
          nudgeMinContextLimitPct: draft.min / 100,
          autoModelContextLimit: draft.autoWindow === true,
          autoNudge: draft.autoNudge === true,
        };
        const limit = Number(draft.limit);
        if (draft.limit !== '' && Number.isFinite(limit) && limit >= 1000) patch.modelContextLimit = Math.round(limit);
        send({ patch: patch });
      }

      function preset(name) {
        const table = { conservative: [75, 90], balanced: [70, 85], aggressive: [50, 70] };
        const pair = table[name];
        if (!pair || !draft) return;
        setDraft(Object.assign({}, draft, { max: pair[0], emergency: pair[1] }));
        send({
          patch: {
            nudgeMaxContextLimitPct: pair[0] / 100,
            nudgeEmergencyThresholdPct: pair[1] / 100,
          },
        });
      }

      if (!info || info.available !== true || !draft) return null;

      function slider(key, label, low, high, fallback) {
        return h(
          'div',
          { className: 'luc-acp-row', key: key },
          h('div', { className: 'luc-acp-label' }, label),
          h('input', {
            type: 'range',
            min: low,
            max: high,
            step: 1,
            value: draft[key] == null ? fallback : draft[key],
            'aria-label': label,
            onChange: function (event) {
              const next = Object.assign({}, draft, {});
              next[key] = Number(event.target.value);
              setDraft(next);
            },
          }),
          h('div', { className: 'luc-acp-val' }, String(draft[key] == null ? fallback : draft[key]) + '%'),
        );
      }

      return h(
        'div',
        { className: 'luc-acp' },
        h('style', null, ACP_CSS),
        h(
          'div',
          { className: 'luc-acp-head' },
          h('span', { className: 'luc-acp-title' }, '上下文压缩'),
          h('span', { className: 'luc-acp-tag' }, 'billion-context · ACP'),
        ),
        h(
          'p',
          { className: 'luc-acp-sub' },
          'billion-context 只把六个可热调的键交给宿主设置层，没带自己的页面，这层壳由露西亚补上。改完下一条消息就生效，不用重启。',
        ),
        h(
          'div',
          { className: 'luc-acp-row', key: 'limit' },
          h('div', { className: 'luc-acp-label' }, '窗口大小'),
          h('input', {
            type: 'number',
            min: 1000,
            step: 1000,
            value: draft.limit,
            placeholder: '留空 = 按模型自动探测',
            'aria-label': '窗口大小',
            onChange: function (event) {
              setDraft(Object.assign({}, draft, { limit: String(event.target.value) }));
            },
          }),
          h('div', { className: 'luc-acp-val' }, 'tokens'),
        ),
        h(
          'div',
          { className: 'luc-acp-row', key: 'autoWindow' },
          h('div', { className: 'luc-acp-label' }, '自动窗口'),
          h(
            'label',
            { className: 'luc-acp-check' },
            h('input', {
              type: 'checkbox',
              checked: draft.autoWindow === true,
              onChange: function (event) {
                setDraft(Object.assign({}, draft, { autoWindow: event.target.checked }));
              },
            }),
            h('span', null, draft.autoWindow === true ? '开启（向模型 API 探测真实窗口）' : '关闭（只认上面填的值）'),
          ),
          h('div', null),
        ),
        slider('max', '压力线', 40, 95, 70),
        slider('emergency', '紧急线', 50, 99, 85),
        slider('min', '下限线', 20, 90, 45),
        h(
          'div',
          { className: 'luc-acp-row', key: 'autoNudge' },
          h('div', { className: 'luc-acp-label' }, '自动提醒'),
          h(
            'label',
            { className: 'luc-acp-check' },
            h('input', {
              type: 'checkbox',
              checked: draft.autoNudge === true,
              onChange: function (event) {
                setDraft(Object.assign({}, draft, { autoNudge: event.target.checked }));
              },
            }),
            h('span', null, draft.autoNudge === true ? '开启（到线就提醒模型压缩）' : '关闭（只留 /acp-prune 手动触发）'),
          ),
          h('div', null),
        ),
        h(
          'div',
          { className: 'luc-acp-actions' },
          h('button', { type: 'button', className: 'luc-acp-btn is-primary', disabled: busy, onClick: save }, '保存'),
          h('button', { type: 'button', className: 'luc-acp-btn', disabled: busy, onClick: function () { preset('conservative'); } }, '保守'),
          h('button', { type: 'button', className: 'luc-acp-btn', disabled: busy, onClick: function () { preset('balanced'); } }, '均衡'),
          h('button', { type: 'button', className: 'luc-acp-btn', disabled: busy, onClick: function () { preset('aggressive'); } }, '激进'),
          h(
            'button',
            {
              type: 'button',
              className: 'luc-acp-btn',
              disabled: busy,
              onClick: function () {
                setDraft(acpDraft({}));
                send({ patch: { nudgeMaxContextLimitPct: 0.7, nudgeEmergencyThresholdPct: 0.85, nudgeMinContextLimitPct: 0.45 } });
              },
            },
            '恢复默认',
          ),
        ),
        h(
          'p',
          { className: 'luc-acp-note' },
          msg || '写入 profile 的 compaction-acp 条目；窗口值留空时沿用自动探测，要清掉已存的值请用 /acp-prune config reset modelContextLimit。',
        ),
      );
    }

    function SettingsSection() {
      const [look, setLook] = React.useState(lookState);
      /* Where the card actually lands, so the workspace caveat names a real path. */
      const [personaPath, setPersonaPath] = React.useState('');
      React.useEffect(function () {
        let alive = true;
        fetch('/lucia-theme/persona', { cache: 'no-store' })
          .then(function (response) {
            return response.ok ? response.json() : null;
          })
          .then(function (json) {
            if (alive && json && json.path) setPersonaPath(String(json.path));
          })
          .catch(function () {
            /* host half without the route: the note simply shows no path */
          });
        return function () {
          alive = false;
        };
      }, []);

      /* Where the preset source lives, and the reply line of the last recording. */
      const [prefPath, setPrefPath] = React.useState('');
      const [prefMsg, setPrefMsg] = React.useState('');
      /*
       * The regenerate button carries `enabled: look.persona` on the wire, so while the switch is
       * off the host only ever *deletes* — the click looks like it did nothing. Say so instead.
       */
      const [personaMsg, setPersonaMsg] = React.useState('');
      React.useEffect(function () {
        let alive = true;
        fetchPresetInfo().then(function (path) {
          if (alive && path) setPrefPath(path);
        });
        return function () {
          alive = false;
        };
      }, []);

      React.useEffect(function () {
        const listener = function (nextLook) { setLook(Object.assign({}, nextLook)); };
        lookSubscribers.add(listener);
        return function () { lookSubscribers.delete(listener); };
      }, []);

      function commit(next) {
        lookState = next;
        setLook(next);
        saveLook(next);
        applyLook(next);
      }

      function update(key, value) {
        const next = Object.assign({}, look, lookState, {});
        next[key] = value;
        commit(next);
      }

      function row(key, name) {
        return h(
          'div',
          { className: 'luc-set-row', key: key },
          h('div', { className: 'luc-set-name' }, name),
          h('input', {
            className: 'luc-set-range',
            type: 'range',
            min: 0,
            max: 100,
            step: 1,
            value: look[key],
            'aria-label': name,
            onChange: function (event) {
              update(key, Number(event.target.value));
            },
          }),
          h('div', { className: 'luc-set-val' }, look[key] + '%'),
        );
      }

      return h(
        'div',
        { className: 'luc-set' },
        h(Style),
        h(
          'p',
          { className: 'luc-set-sub' },
          '背景视频与界面表层的强度。拖动即时生效，自动保存在本机浏览器；换机器要重新调。',
        ),
        row('surface', '界面不透明度'),
        row('video', '背景视频强度'),
        row('veil', '背景压暗'),
        h(
          'div',
          { className: 'luc-set-row', key: 'scene' },
          h('div', { className: 'luc-set-name' }, '影片选择'),
          h(
            'div',
            { className: 'luc-set-seg' },
            SCENE_LIST.map(function (scene, index) {
              const value = index + 1;
              const active = Math.max(1, Math.min(SCENE_LIST.length, Number(look.scene) || 1)) === value;
              return h(
                'button',
                {
                  key: value,
                  type: 'button',
                  className: 'luc-set-seg-btn' + (active ? ' is-on' : ''),
                  onClick: function () {
                    update('scene', value);
                  },
                },
                scene.label,
              );
            }),
          ),
        ),
        h(
          'div',
          { className: 'luc-set-row', key: 'status' },
          h('div', { className: 'luc-set-name' }, '固定台词'),
          h('input', {
            className: 'luc-set-input',
            type: 'text',
            maxLength: STATUS_MAX,
            value: look.status,
            placeholder: '留空 = 按状态自动换台词',
            'aria-label': '固定台词',
            onChange: function (event) {
              update('status', String(event.target.value).slice(0, STATUS_MAX));
            },
          }),
        ),
        h(
          'p',
          { className: 'luc-set-sub' },
          '留空时按状态自动轮换台词；填了就一直显示这句。',
        ),
        h(
          'div',
          { className: 'luc-set-row', key: 'persona' },
          h('div', { className: 'luc-set-name' }, '角色扮演'),
          h(
            'label',
            { className: 'luc-set-check' },
            h('input', {
              type: 'checkbox',
              checked: look.persona === true,
              onChange: function (event) {
                update('persona', event.target.checked);
              },
            }),
            h('span', null, look.persona === true ? '开启（正在与露西亚共鸣）' : '关闭（默认）'),
          ),
        ),
        h(
          'p',
          { className: 'luc-set-sub' },
          '也可以直接点输入卡上那颗「' + dialVerb() + '」的键来切换（共鸣后按钮点亮，再点一次结束共鸣）。开关直接作用于系统提示词：开启后每次对话都会带上角色卡，不往任何工作区写文件，所以换工作区、换会话一样生效。',
        ),
        h(
          'div',
          { className: 'luc-set-row', key: 'personaWork' },
          h('div', { className: 'luc-set-name' }, '工作时也扮演'),
          h(
            'label',
            { className: 'luc-set-check' },
            h('input', {
              type: 'checkbox',
              checked: look.personaWork === true,
              disabled: look.persona !== true,
              onChange: function (event) {
                update('personaWork', event.target.checked);
              },
            }),
            h(
              'span',
              null,
              look.persona !== true
                ? '需先开启「角色扮演」'
                : look.personaWork === true
                  ? '开启（工作输出也用露西亚口吻，代码本身仍保持原样）'
                  : '关闭（代码 / 命令 / 日志保持专业，只有对话用角色口吻）',
            ),
          ),
        ),
        h(
          'p',
          { className: 'luc-set-note' },
          '角色卡作为系统提示词的一部分发给模型：',
          h('b', null, '任何工作区、任何会话都生效'),
          '，且不会往你的目录里放文件。两个开关只存一行状态在 ',
          personaPath ? h('code', null, personaPath) : h('code', null, '…'),
          '。',
        ),
        h(
          'div',
          { className: 'luc-set-row', key: 'frame' },
          h('div', { className: 'luc-set-name' }, '窗口外框'),
          h(
            'label',
            { className: 'luc-set-check' },
            h('input', {
              type: 'checkbox',
              checked: look.frame !== false,
              onChange: function (event) {
                update('frame', event.target.checked);
              },
            }),
            h('span', null, look.frame !== false ? '开启（玫瑰金边框 + 标题栏）' : '关闭（还原原生界面）'),
          ),
        ),
        h(
          'div',
          { className: 'luc-set-row', key: 'splash' },
          h('div', { className: 'luc-set-name' }, '开屏动画'),
          h(
            'label',
            { className: 'luc-set-check' },
            h('input', {
              type: 'checkbox',
              checked: look.splash !== false,
              onChange: function (event) {
                update('splash', event.target.checked);
              },
            }),
            h(
              'span',
              null,
            look.splash !== false ? '开启（下次启动生效，点击画面可跳过）' : '关闭（下次启动生效）',
            ),
          ),
        ),
        h(
          'div',
          { className: 'luc-set-row', key: 'splashSound' },
          h('div', { className: 'luc-set-name' }, '开屏声音'),
          h(
            'label',
            { className: 'luc-set-check' },
            h('input', {
              type: 'checkbox',
              checked: look.splashSound !== false,
              onChange: function (event) {
                update('splashSound', event.target.checked);
              },
            }),
            h('span', null, look.splashSound !== false ? '开启（下次启动生效）' : '关闭（下次启动生效）'),
          ),
        ),
        h(
          'p',
          { className: 'luc-set-sub' },
          '边框是浮在界面边缘的覆盖层，不会改变应用视口尺寸（改动视口会让宿主内置的账号/充值视图错位）。万一那边点不动，关掉「窗口外框」即可退回原生界面。',
        ),
        h(
          'div',
          { className: 'luc-set-actions' },
          h(
            'button',
            {
              type: 'button',
              className: 'luc-set-btn',
              onClick: function () {
                fetch('/lucia-theme/open-card', { method: 'POST' }).catch(function () {});
              },
            },
            '打开角色卡文件',
          ),
          h(
            'button',
            {
              type: 'button',
              className: 'luc-set-btn',
              onClick: function () {
                if (lookState.persona !== true) {
                  /* No file and no prompt text while the switch is off; say so instead of pretending. */
                  setPersonaMsg('角色扮演关闭中：卡片不会被加载，先打开上面的「角色扮演」开关。');
                  return;
                }
                syncPersona(lookState);
                setPersonaMsg('已生效：下一条消息起使用最新的角色卡。');
              },
            },
            '应用角色卡',
          ),
          h(
            'span',
            { className: 'luc-set-hint' },
            personaMsg ||
              (look.persona === true
                ? '改完角色卡点它，下一条消息即生效'
                : '角色扮演关闭：卡片不会被加载'),
          ),
        ),
        h(
          'p',
          { className: 'luc-set-sub' },
          '角色卡文件：',
          h('code', null, 'lucia-theme\\assets\\persona.md'),
          '。编辑后点「应用角色卡」即可，无需重启。',
        ),
        h(
          'div',
          { className: 'luc-set-actions' },
          h(
            'button',
            {
              type: 'button',
              className: 'luc-set-btn',
              onClick: function () {
                /* Manual recovery: the layer is a body child no slot owns, so re-mount it on demand. */
                const existing = document.getElementById('luc-backdrop');
                if (existing) existing.remove();
                mountBackdrop();
                applyBackdropLook(lookState);
              },
            },
            '重新装载背景',
          ),
          h(
            'button',
            {
              type: 'button',
              className: 'luc-set-btn',
              onClick: function () {
                commit(Object.assign({}, presetLook()));
              },
            },
            '恢复默认',
          ),
          h('span', { className: 'luc-set-hint' }, '回到插件预设，不是 100% / 100% / 0%'),
        ),
        /*
         * Publishing: the default look ships *inside* `client.js`. `assets/preset.json` is the
         * source that `build.py` bakes in, so a downloader needs no file and no button — they get
         * exactly what the author recorded. This button only re-records that source file while
         * developing; a published plugin sits in a read-only package and the write simply fails.
         */
        h(
          'p',
          { className: 'luc-set-sub' },
          '外观随包发布：下载者装好就是预设的样子，不需要点任何按钮。当前这套预设已经烘焙进 client.js。',
        ),
        h(
          'div',
          { className: 'luc-set-actions' },
          h(
            'button',
            {
              type: 'button',
              className: 'luc-set-btn',
              onClick: function () {
                setPrefMsg('写入中…');
                savePreset().then(function (reply) {
                  setPrefMsg(
                    reply && reply.ok
                      ? '已写入 ' + (reply.path || 'preset.json') + '，重新 build 后才生效'
                      : '写入失败：' + (reply && reply.error ? reply.error : '无响应'),
                  );
                });
              },
            },
            '存为插件预设',
          ),
          h(
            'span',
            { className: 'luc-set-hint' },
            prefMsg || '作者用：把当前外观录进 assets/preset.json',
          ),
        ),
        h(
          'p',
          { className: 'luc-set-sub' },
          '预设文件：',
          h('code', null, prefPath || 'lucia-theme\\assets\\preset.json'),
          '。这是给开发目录用的录制入口；录制后要重新 build 才会进入发布版。两个角色扮演开关也会一起录进预设。',
        ),
        h(AcpCard, { key: 'acp' }),
      );
    }

    return {
      inject: ['slots'],
      apply(ctx) {
        /* Never let this half abort the boot pass: a failed client entry can stop the page. */
        try {
          lookState = loadLook();
          const theme = ctx.get('theme');
          if (theme) {
            themeSeat = theme;
          } else {
            /* The restricted context may hide a service until it is injected. */
            ctx.inject(['theme'], function (child) {
              themeSeat = child.theme;
              applySurface(lookState.surface);
            });
          }
          applyLook(lookState);
          ensureLiquidFilter();
          restartPhaseTimer();
          ctx.effect(function () {
            return function () {
              stopPhaseTimer();
              if (typeTimer) {
                clearInterval(typeTimer);
                typeTimer = 0;
              }
              try {
                if (surfaceOff) surfaceOff();
                if (extraOff) extraOff();
              } catch (error) {
                /* the theme layer is removed with the plugin anyway */
              }
            };
          });
          ctx.effect(function () {
            const dispose = mountBackdrop();
            setTimeout(mountBalanceChip, 1500);
            setTimeout(mountSideDeco, 1200);
        setTimeout(mountComposerLook, 400);
            setTimeout(mountHeaderClean, 900);
            return dispose;
          });
          ctx.effect(function () {
            return startPanelSkin();
          });
          ctx.effect(function () {
            return startEffortSlider();
          });
          /* Normal startup is the host's progress-bar prelude.  The full title
             film is only a fallback when that host prelude is unavailable; never
             stack the two animations. */
          if (lookState.splash !== false && !window.__DSH_LUCIA_EARLY__) mountSplash();
          ctx.slots.inject('settings.section', function () {
            try {
              return ctx.slots.register(
                { name: 'settings.section', id: 'lucia', order: 25, label: '露西亚' },
                SettingsSection,
              );
            } catch (error) {
              console.error('[lucia-theme] settings section registration failed', error);
              return function () {};
            }
          });
          ctx.slots.inject('conversation.composer.dock', function () {
            try {
              return ctx.slots.register(
                { name: 'conversation.composer.dock', id: 'lucia-terminal-5', order: 60 },
                DockCard,
              );
            } catch (error) {
              console.error('[lucia-theme] dock registration failed', error);
              return function () {};
            }
          });
          ctx.slots.inject('sidebar.brand.mark', function () {
            try {
              /* Lower priority value wins a single-slot cell: the shipped mark registers at 0. */
              return ctx.slots.register({ name: 'sidebar.brand.mark', priority: 100 }, BrandMark);
            } catch (error) {
              console.error('[lucia-theme] brand mark registration failed', error);
              return function () {};
            }
          });
          ctx.slots.inject('sidebar.brand.name', function () {
            try {
              /* Same rule for the wordmark: the shipped "deepseek GRAY RAVEN" text is the fallback. */
              return ctx.slots.register({ name: 'sidebar.brand.name', priority: 100 }, BrandName);
            } catch (error) {
              console.error('[lucia-theme] brand name registration failed', error);
              return function () {};
            }
          });
        } catch (error) {
          console.error('[lucia-theme] apply failed', error);
        }
      },
    };
  },
});
