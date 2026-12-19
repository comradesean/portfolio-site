export interface Repo {
  name: string;
  category: string; // factual taxonomy tag
  what: string; // one-line factual statement
  why: string; // the factual reason it exists
  how: string; // stack + approach facts
  language: string;
  stars: number;
  forks: number;
  pushed: string; // YYYY-MM of last push
  url: string;
}

export interface Fork {
  name: string;
  url: string;
}

// Facts sourced from api.github.com/users/comradesean/repos and each repo's
// README (fetched 2026-12-19). No invented dates or motivations.
export const repos: Repo[] = [
  {
    name: 'mgo2server',
    category: 'server emulator',
    what: 'An online server emulator for Metal Gear Online 2, targeting the retail MGS4 disc (BLUS30109).',
    why: 'The official servers no longer exist, ending online play. The protocol layer was rebuilt from the game binary, which makes reimplementing the server possible.',
    how: 'Java 25 and Netty, with Postgres for persistence. 83 of the 112 client-to-server commands are implemented; coverage is tracked in dev/docs/COMMANDS.md and cross-indexed in PACKETS.md.',
    language: 'Kaitai Struct',
    stars: 2,
    forks: 0,
    pushed: '2026-10',
    url: 'https://github.com/comradesean/mgo2server',
  },
  {
    name: 'tlou-factions-server',
    category: 'server emulator',
    what: 'A self-hosted backend that brings The Last of Us: Factions (PS3 multiplayer, BCUS98174) back online under the RPCS3 emulator.',
    why: "Sony's original servers are gone. The network backend was reconstructed from a decrypted EBOOT.elf and serves the game locally.",
    how: 'Gets a real client through auth, lobby, and hosting/join. The repository also carries the reverse-engineering research the server is built on.',
    language: 'Kaitai Struct',
    stars: 4,
    forks: 1,
    pushed: '2026-08',
    url: 'https://github.com/comradesean/tlou-factions-server',
  },
  {
    name: 'dso',
    category: 'server emulator',
    what: 'A clean-room game server for FromSoftware\'s "Frpg2" online titles — Dark Souls II and Dark Souls III — written in Go.',
    why: "FromSoftware's servers for these titles no longer exist. The protocol and packet definitions derive from community reverse-engineering work.",
    how: 'A single container-friendly binary hosts any supported game, selected by the DSO_GAME environment toggle. Only wire-format knowledge is reused — no third-party server code.',
    language: 'Go',
    stars: 2,
    forks: 0,
    pushed: '2026-08',
    url: 'https://github.com/comradesean/dso',
  },
  {
    name: 'ACBrotherhoodEditor',
    category: 'save-file tool',
    what: "Tools for Assassin's Creed Brotherhood OPTIONS and SAV save files, including uPlay and Facebook cape unlockers.",
    why: 'The reward-unlock paths the game shipped with are no longer available, so the tools write unlock states and player data directly into save files.',
    how: "Built on an LZSS implementation that matches the game's compressor byte for byte. Includes a uPlay rewards unlocker, a cape unlocker with player-name editing.",
    language: 'Python',
    stars: 1,
    forks: 1,
    pushed: '2026-07',
    url: 'https://github.com/comradesean/ACBrotherhoodEditor',
  },
  {
    name: 'SimTheme-Park-Lost-Kingdom',
    category: 'repair tool',
    what: 'Repair scripts for a 1998 InstallShield self-extracting installer (BullfrogPlug In.exe) pulled from the Wayback Machine.',
    why: 'The file was transferred over FTP in ASCII mode, which inserted a 0x0A after every standalone 0x0D and corrupted the binaries.',
    how: 'The scripts undo that corruption rule. The README documents the approach, which generalizes to any binary file damaged by the same kind of transfer mistake.',
    language: 'Python',
    stars: 0,
    forks: 0,
    pushed: '2026-05',
    url: 'https://github.com/comradesean/SimTheme-Park-Lost-Kingdom',
  },
  {
    name: 'AC2Editor',
    category: 'save-file tool',
    what: "A tool for unlocking DLC and uPlay rewards in Assassin's Creed II save files, PC and PS3 OPTIONS.",
    why: 'Reward and DLC unlock states live as flags inside OPTIONS files; the editor toggles them directly, listing every unlockable Templar Lairs map.',
    how: 'Keyboard-driven editor: navigate, toggle unlocks, save, quit. Supports both PC and PS3 OPTIONS files.',
    language: 'Python',
    stars: 0,
    forks: 0,
    pushed: '2026-01',
    url: 'https://github.com/comradesean/AC2Editor',
  },
  {
    name: 'ACWW-Letter-Editor',
    category: 'save-file tool',
    what: 'A Qt5 application for viewing and editing letters in Animal Crossing: Wild World save files.',
    why: 'Letters and stationery are stored inside the save file in a format only the game can render; the editor extracts them for viewing and editing outside the game.',
    how: 'Reads .sav files across all 4 player slots — 20 inventory, 20 mailbox, 75 bank slots. Extracts all 64 letter stationery backgrounds and fonts from the ROM for authentic preview rendering.',
    language: 'C++',
    stars: 2,
    forks: 0,
    pushed: '2026-01',
    url: 'https://github.com/comradesean/ACWW-Letter-Editor',
  },
  {
    name: 'FinalFantasyXV-Unlocker',
    category: 'unlock tool',
    what: 'A Windows utility for unlocking exclusive and promotional content in Final Fantasy XV Windows Edition.',
    why: 'The Twitch Prime rewards promotion ended years ago, leaving rewards like the Kooky Chocobo and bonus Gil permanently inaccessible through legitimate means.',
    how: 'Started as a way to spoof the defunct rewards system, then implemented the unlock path so the previously unreachable content can be enabled.',
    language: 'CSS',
    stars: 0,
    forks: 0,
    pushed: '2025-12',
    url: 'https://github.com/comradesean/FinalFantasyXV-Unlocker',
  },
  {
    name: 'pokemon-gen3-mysterygift-tool',
    category: 'save-file tool',
    what: 'A tool for injecting Mystery Gift Wonder Cards into Pokémon Generation III save files (FireRed, LeafGreen, Emerald).',
    why: 'Official event distributions for these titles no longer exist, so event Pokémon can only be obtained by writing authentic Wonder Cards into saves.',
    how: 'Includes a visual Wonder Card editor with ROM-accurate graphics, a GREEN MAN script disassembler, and ROM graphics extraction for fonts and other assets.',
    language: 'C++',
    stars: 1,
    forks: 1,
    pushed: '2025-11',
    url: 'https://github.com/comradesean/pokemon-gen3-mysterygift-tool',
  },
  {
    name: 'MysteryGiftInjector',
    category: 'save-file tool',
    what: 'A Windows Forms application for injecting Mystery Gift event tickets into Pokémon Generation III save files.',
    why: 'The event tickets are no longer distributed; the tool injects the Aurora Ticket (Emerald) and Mystic or Aurora Ticket (FireRed/LeafGreen) into saves.',
    how: 'Drag-and-drop interface with automatic CRC validation and correction, preserving save-file integrity.',
    language: 'C#',
    stars: 2,
    forks: 0,
    pushed: '2025-11',
    url: 'https://github.com/comradesean/MysteryGiftInjector',
  },
];

export const forks: Fork[] = [
  { name: 'rpcs3', url: 'https://github.com/comradesean/rpcs3' },
  { name: '86Box', url: 'https://github.com/comradesean/86Box' },
  { name: 'acb-rdv', url: 'https://github.com/comradesean/acb-rdv' },
  { name: 'BusLocations', url: 'https://github.com/comradesean/BusLocations' },
  { name: 'ai-job-search', url: 'https://github.com/comradesean/ai-job-search' },
];