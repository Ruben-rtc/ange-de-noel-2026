import type { MemberId } from '../config/family';

export interface EncryptedVaultEntry {
  salt: string;
  pinCheck: string;
  cipherHex: string;
}

// Tirage officiel 2026 v2 chiffré par code PIN (Kateryna -> Ruben, Riemer <-> Dineke exclus, Ruben != Kateryna)
export const ENCRYPTED_DRAW_2026: Record<MemberId, EncryptedVaultEntry> = {
  "ruben": {
    "salt": "5a2b02311db8e770",
    "pinCheck": "a0090c90009c356e",
    "cipherHex": "12ebbd516789594fcf1596"
  },
  "kateryna": {
    "salt": "fc91eb9024456b9d",
    "pinCheck": "7f096973b11708c4",
    "cipherHex": "c44b550478ab39b98cbf"
  },
  "riemer": {
    "salt": "b36afc492df6865c",
    "pinCheck": "4ad528e50c2d73ed",
    "cipherHex": "7646ce04a16fcec46fd6"
  },
  "dineke": {
    "salt": "fed7d3e7acab3c0e",
    "pinCheck": "39ede6eafdb353c4",
    "cipherHex": "319e6e11d7847df3b217"
  },
  "falco": {
    "salt": "abc36d5efc5d4e49",
    "pinCheck": "dbd5cea9902b8145",
    "cipherHex": "b620c92532a0df4acc1e52b00c"
  },
  "linde": {
    "salt": "b5e35fe9063ad652",
    "pinCheck": "ba7e709a92254056",
    "cipherHex": "1a6dfdaa37753d42c4c26b"
  }
};
