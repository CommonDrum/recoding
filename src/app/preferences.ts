/** Available theme ids. Add one here + a block in styles.css + an entry in THEMES. */
export type ThemeId =
  | 'catppuccin'
  | 'tokyo-night'
  | 'dracula'
  | 'gruvbox'
  | 'nord'
  | 'everforest';

/** Visual chrome around the typing area (cosmetic only — no mechanics change). */
export type EditorStyle = 'macos' | 'editor' | 'terminal';

/**
 * User preferences. Kept as an object (not a bare theme string) so new settings
 * — font size, sound, keymap — can be added later without breaking stored data.
 */
export interface Preferences {
  theme: ThemeId;
  editorStyle: EditorStyle;
}

export const DEFAULT_PREFERENCES: Preferences = {
  theme: 'catppuccin',
  editorStyle: 'macos',
};

export interface EditorStyleMeta {
  id: EditorStyle;
  name: string;
  blurb: string;
}

export const EDITOR_STYLES: EditorStyleMeta[] = [
  { id: 'macos', name: 'Desktop window', blurb: 'Rounded window with traffic-light buttons.' },
  { id: 'editor', name: 'Editor tab', blurb: 'A clean tabbed editor frame with a status bar.' },
  { id: 'terminal', name: 'Terminal · vim', blurb: 'Bare terminal frame with a vim-style status line.' },
];

/** Display metadata + preview swatch for each theme, used by the preferences page. */
export interface ThemeMeta {
  id: ThemeId;
  name: string;
  origin: string;
  blurb: string;
  swatch: {
    bg: string;
    accent: string;
    keyword: string;
    fn: string;
    string: string;
    text: string;
  };
}

export const THEMES: ThemeMeta[] = [
  {
    id: 'catppuccin',
    name: 'Catppuccin Mocha',
    origin: 'catppuccin/catppuccin',
    blurb: 'Soft, pastel, and easy on the eyes — the community-favourite warm dark palette.',
    swatch: {
      bg: '#1e1e2e',
      accent: '#cba6f7',
      keyword: '#cba6f7',
      fn: '#89b4fa',
      string: '#a6e3a1',
      text: '#cdd6f4',
    },
  },
  {
    id: 'tokyo-night',
    name: 'Tokyo Night',
    origin: 'enkia/tokyo-night',
    blurb: 'Cool blues over deep navy — a calm, neon-tinged night-city feel.',
    swatch: {
      bg: '#1a1b26',
      accent: '#7aa2f7',
      keyword: '#bb9af7',
      fn: '#7aa2f7',
      string: '#9ece6a',
      text: '#c0caf5',
    },
  },
  {
    id: 'dracula',
    name: 'Dracula',
    origin: 'dracula/dracula-theme',
    blurb: 'High-contrast and vivid — the iconic purple-and-pink classic.',
    swatch: {
      bg: '#282a36',
      accent: '#bd93f9',
      keyword: '#ff79c6',
      fn: '#50fa7b',
      string: '#f1fa8c',
      text: '#f8f8f2',
    },
  },
  {
    id: 'gruvbox',
    name: 'Gruvbox Dark',
    origin: 'morhetz/gruvbox',
    blurb: 'Warm, retro, earthy oranges and greens — easy contrast with zero neon.',
    swatch: {
      bg: '#282828',
      accent: '#fe8019',
      keyword: '#fb4934',
      fn: '#8ec07c',
      string: '#b8bb26',
      text: '#ebdbb2',
    },
  },
  {
    id: 'nord',
    name: 'Nord',
    origin: 'nordtheme/nord',
    blurb: 'Arctic, frosty blues and teals — clean, muted, and quietly professional.',
    swatch: {
      bg: '#2e3440',
      accent: '#88c0d0',
      keyword: '#81a1c1',
      fn: '#88c0d0',
      string: '#a3be8c',
      text: '#d8dee9',
    },
  },
  {
    id: 'everforest',
    name: 'Everforest',
    origin: 'sainnhe/everforest',
    blurb: 'Soft, mossy greens — a calm, low-saturation forest palette.',
    swatch: {
      bg: '#2d353b',
      accent: '#a7c080',
      keyword: '#e67e80',
      fn: '#a7c080',
      string: '#83c092',
      text: '#d3c6aa',
    },
  },
];

const VALID_THEMES = new Set<ThemeId>(THEMES.map((t) => t.id));
const VALID_STYLES = new Set<EditorStyle>(EDITOR_STYLES.map((s) => s.id));

/** Merge unknown/partial stored data onto defaults so old records stay valid. */
export function sanitizePreferences(raw: unknown): Preferences {
  const data = (raw ?? {}) as Partial<Preferences>;
  const theme = VALID_THEMES.has(data.theme as ThemeId)
    ? (data.theme as ThemeId)
    : DEFAULT_PREFERENCES.theme;
  const editorStyle = VALID_STYLES.has(data.editorStyle as EditorStyle)
    ? (data.editorStyle as EditorStyle)
    : DEFAULT_PREFERENCES.editorStyle;
  return { theme, editorStyle };
}
