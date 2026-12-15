/* ============================================================
   CTF LOG — add one object per CTF / challenge set.
   Each one becomes a tile on the wall; tiles shrink automatically
   as the list grows.

   fields:
     slug        unique id, also the writeup file name
     name        "Breach CTF 2025"
     platform    "OverTheWire" | "TryHackMe" | "HackTheBox" | "picoCTF" | "Jeopardy CTF" ...
     date        "2025-03" (year-month) or "2025-03-14"
     difficulty  "easy" | "medium" | "hard" | "insane"  → tile colour
     categories  ["web", "crypto", "forensics", "pwn", "rev", "osint", "linux", "misc"]
     result      optional, e.g. "Rank 42 / 600" or "12 / 15 flags"
     summary     one or two lines
     writeup     "writeups/<slug>.md" (Markdown), or "" if not written yet
     link        optional link to the CTF / room
   ============================================================ */
window.CTFS = [
  {
    slug: "overthewire-bandit",
    name: "OverTheWire: Bandit",
    platform: "OverTheWire",
    date: "",
    difficulty: "easy",
    categories: ["linux"],
    result: "",
    summary: "Linux command-line wargame: SSH, file permissions, pipes and text processing.",
    writeup: "",
    link: "https://overthewire.org/wargames/bandit/",
  },
  {
    slug: "breach-ctf",
    name: "Breach CTF",
    platform: "Jeopardy CTF",
    date: "",
    difficulty: "medium",
    categories: ["misc"],
    result: "",
    summary: "Jeopardy-style CTF.",
    writeup: "",
    link: "",
  },
];
