import type { MemberId } from '../config/family';

export interface EncryptedVaultEntry {
  salt: string;
  pinCheck: string;
  cipherHex: string;
}

// Tirage officiel 2026 chiffré par code PIN (couples Ruben<->Kateryna et Riemer<->Dineke exclus)
export const ENCRYPTED_DRAW_2026: Record<MemberId, EncryptedVaultEntry> = {
  "ruben": {
    "salt": "6be312cc1bb80929",
    "pinCheck": "e4b12e3ae4f360ee",
    "cipherHex": "a558517eeab0ad909014a9"
  },
  "kateryna": {
    "salt": "1cefe071201e1045",
    "pinCheck": "1efa2e29898b4672",
    "cipherHex": "f00cfb55427ea71c2162"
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
    "salt": "731713360de7c243",
    "pinCheck": "c764a344682523b0",
    "cipherHex": "2c40cb6cf4ddab03bba463"
  },
  "linde": {
    "salt": "01e4074413f8e2bb",
    "pinCheck": "190d561bf21551ec",
    "cipherHex": "d97a354ff8f357434bb82dcc34"
  }
};
