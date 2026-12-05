import { createBracketsJsonFile } from '../rules/brackets';
import { createClaudeChangesJsonFile } from '../rules/claude-changes';
import { createClaudeInterruptJsonFile } from '../rules/claude-interrupt';
import { createClaudeNewSessionJsonFile } from '../rules/claude-new-session';
import { createClaudeOpenFolderJsonFile } from '../rules/claude-open-folder';
import { createClaudeRedoJsonFile } from '../rules/claude-redo';
import { createClaudeSearchJsonFile } from '../rules/claude-search';
import { createClaudeTerminalJsonFile } from '../rules/claude-terminal';
import { createFirefoxRedoJsonFile } from '../rules/firefox-redo';
import { createKeychronB1ProJsonFile } from '../rules/keychron-b1-pro';
import { createNotionTabJsonFile } from '../rules/notion-tab';
import { createWindowsNumberKeysJsonFile } from '../rules/pc-replace-keys';

export enum KarabinerModifierKeys {
  ANY = 'any',
  RIGHT_OPTION = 'right_option',
  LEFT_OPTION = 'left_option',
  RIGHT_SHIFT = 'right_shift',
  LEFT_SHIFT = 'left_shift',
  RIGHT_COMMAND = 'right_command',
  LEFT_COMMAND = 'left_command',
  RIGHT_CONTROL = 'right_control',
  LEFT_CONTROL = 'left_control',
}

export enum KarabinerKeyCodes {
  TIRET = 'equal_sign',
  PARENTESE_OUVRANTE = '5',
  PARENTESE_FERMANTE = 'hyphen',
  SIMPLE_GUILLEMET = '4',
  PARAGRAPHE = '6',
  Y = 'y',
  Z = 'w',
  W = 'z',
  AROBAS = 'grave_accent_and_tilde',
  INFERIEUR = 'non_us_backslash',
  U_ACCENT_GRAVE = 'quote',
  J = 'j',
  B = 'b',
  I = 'i',
  D = 'd',
  F = 'f',
  T = 't',
  N = 'n',
  P = 'p',
  C = 'c',
  TAB = 'tab',
  ANTISLASH = 'backslash',
}

export enum Applications {
  FIREFOX = '^org\\.mozilla\\.firefox$',
  CLAUDE = '^com\\.anthropic\\.claudefordesktop$',
  NOTION = '^notion\\.id$',
}

export type KarabinerDeviceIdentifier = {
  vendor_id: number;
  product_id: number;
  is_keyboard: boolean;
};

export const KarabinerDevices: { KEYCHRON_B1_PRO: KarabinerDeviceIdentifier } = {
  KEYCHRON_B1_PRO: {
    vendor_id: 13364,
    product_id: 1819,
    is_keyboard: true,
  },
};

export enum jsonFileNames {
  PC_REPLACE = 'pc-replace-keys',
  BRACKETS = 'brackets',
  FIREFOX_REDO = 'firefox-redo',
  KEYCHRON_B1_PRO = 'keychron-b1-pro',
  CLAUDE_TERMINAL = 'claude-terminal',
  CLAUDE_CHANGES = 'claude-changes',
  CLAUDE_OPEN_FOLDER = 'claude-open-folder',
  CLAUDE_NEW_SESSION = 'claude-new-session',
  CLAUDE_INTERRUPT = 'claude-interrupt',
  NOTION_TAB = 'notion-tab',
  CLAUDE_REDO = 'claude-redo',
  CLAUDE_SEARCH = 'claude-search',
}

// Fichier unique importé dans Karabiner-Elements : une seule section « Personal keys »
export const personalKeysFileName = 'personal-keys';
export const personalKeysTitle = 'Personal keys';
// Préfixe ajouté au nom de chaque règle générée, pour la repérer dans Karabiner-Elements
export const personalKeysPrefix = 'Personal-keys ';

// Règles générées mais jamais activées automatiquement dans karabiner.json
export const rulesNotEnabledInProfile: jsonFileNames[] = [jsonFileNames.PC_REPLACE];

export const jsonFiles: Record<string, Karabiner> = {
  'pc-replace-keys': createWindowsNumberKeysJsonFile(),
  brackets: createBracketsJsonFile(),
  'firefox-redo': createFirefoxRedoJsonFile(),
  'keychron-b1-pro': createKeychronB1ProJsonFile(),
  'claude-terminal': createClaudeTerminalJsonFile(),
  'claude-changes': createClaudeChangesJsonFile(),
  'claude-open-folder': createClaudeOpenFolderJsonFile(),
  'claude-new-session': createClaudeNewSessionJsonFile(),
  'claude-interrupt': createClaudeInterruptJsonFile(),
  'notion-tab': createNotionTabJsonFile(),
  'claude-redo': createClaudeRedoJsonFile(),
  'claude-search': createClaudeSearchJsonFile(),
};

export type KarabinerRule = {
  description: string;
  manipulators: KarabinerManipulators[];
};

export type Karabiner = {
  title: string;
  rules: KarabinerRule[];
};

export type KarabinerManipulators = {
  type: 'basic';
  from: KarabinerModifier; // Shortcut you want
  to: (KarabinerModifier | KarabinerSetVariable)[]; // Character you want
};

export type KarabinerVariable = {
  name: string;
  value: number;
};

export type KarabinerSetVariable = {
  set_variable: KarabinerVariable;
};

export type KarabinerModifier = {
  modifiers?: KarabinerMandatoryModifier | KarabinerModifierKeys[];
  key_code: KarabinerKeyCodes;
};

export type KarabinerMandatoryModifier = {
  mandatory?: KarabinerModifierKeys[];
  optional?: KarabinerModifierKeys[];
};
