// Minimal local types for @hugeicons/core-free-icons used by the project
// This file supplies fallback declarations for the specific icons the app imports.

declare module '@hugeicons/core-free-icons' {
  // Icon descriptor/object consumed by HugeiconsIcon wrapper
  export type IconDescriptor = any

  export const AiComputerIcon: IconDescriptor
  export const ToolsIcon: IconDescriptor
  export const ArtificialIntelligence01Icon: IconDescriptor
  export const AiCloud02Icon: IconDescriptor

  // General catch-all for any other named icon used elsewhere
  export const __ANY_ICON__: IconDescriptor

  // Allow default import if someone uses it
  const _default: { [key: string]: IconDescriptor }
  export default _default
}
