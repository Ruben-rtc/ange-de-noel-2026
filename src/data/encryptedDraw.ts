import type { MemberId } from '../config/family';

export interface EncryptedVaultEntry {
  salt: string;
  pinCheck: string;
  cipherHex: string;
}

// Tirage officiel 2026 chiffré par code PIN (couples exclus, Kateryna != Falco, Riemer & Dineke préservés)
export const ENCRYPTED_DRAW_2026: Record<MemberId, EncryptedVaultEntry> = {
  "ruben": {
    "salt": "6be312cc1bb80929",
    "pinCheck": "e4b12e3ae4f360ee",
    "cipherHex": "a558517eeab0ad909014a9"
  },
  "kateryna": {
    "salt": "8d3aff93fb6df4a3",
    "pinCheck": "967581e3da78d87b",
    "cipherHex": "5da82b23d57aa321354e00"
  },
  "riemer": {
    "salt": "7108fe07dd448413",
    "pinCheck": "dbf493c6d53459a1",
    "cipherHex": "549f2144554681aa180d"
  },
  "dineke": {
    "salt": "0a9eb4c495cf2bce",
    "pinCheck": "41ca42f44d74a355",
    "cipherHex": "1aa5e9f54fac2585b568"
  },
  "falco": {
    "salt": "a59ffffdbd0112dd",
    "pinCheck": "6844fd67a733ac66",
    "cipherHex": "901a7f6bd263d2a50d2b338175"
  },
  "linde": {
    "salt": "a48eec70a38248b8",
    "pinCheck": "10c3f97ba751596c",
    "cipherHex": "616b0a59d6f73ee1537d"
  }
};
