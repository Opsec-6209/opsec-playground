import type { Language, LanguageCategory } from '../../types'

export const CATEGORIES: { id: LanguageCategory; label: string; icon: string }[] = [
  { id: 'popular', label: 'Beliebt', icon: '⭐' },
  { id: 'web', label: 'Web', icon: '🌐' },
  { id: 'systems', label: 'Systems', icon: '⚙️' },
  { id: 'jvm', label: 'JVM', icon: '☕' },
  { id: 'clr', label: '.NET / CLR', icon: '🟣' },
  { id: 'scripting', label: 'Scripting', icon: '🐍' },
  { id: 'functional', label: 'Functional', icon: 'λ' },
  { id: 'mobile', label: 'Mobile', icon: '📱' },
  { id: 'assembly', label: 'Assembly', icon: '🗜️' },
  { id: 'data', label: 'Data / ML', icon: '📊' },
  { id: 'esoteric', label: 'Esoteric', icon: '🌀' },
  { id: 'legacy', label: 'Legacy', icon: '🏛️' },
  { id: 'other', label: 'Andere', icon: '🧮' },
]

const L = (
  id: string,
  name: string,
  monacoLang: string,
  category: LanguageCategory,
  tier: 1 | 2 | 3 | 4,
  icon: string,
  defaultFile: string,
  description: string,
  fileExtensions: string[] = []
): Language => ({
  id,
  name,
  monacoLang,
  category,
  tier,
  icon,
  defaultFile,
  description,
  fileExtensions,
})

export const LANGUAGES: Language[] = [
  // === Popular (Tier 1 mostly) ===
  L('javascript', 'JavaScript', 'javascript', 'popular', 1, '🟨', 'main.js', 'Die Sprache des Webs. Läuft direkt im Browser.', ['.js', '.mjs']),
  L('typescript', 'TypeScript', 'typescript', 'popular', 2, '🔷', 'main.ts', 'JavaScript mit Typen. Wird zu JS transpiliert.', ['.ts']),
  L('python', 'Python', 'python', 'popular', 1, '🐍', 'main.py', 'Einfach zu lernen, mächtig in der Anwendung.', ['.py']),
  L('html', 'HTML', 'html', 'popular', 1, '🔶', 'index.html', 'Die Struktur des Webs.', ['.html', '.htm']),
  L('css', 'CSS', 'css', 'popular', 1, '🎨', 'style.css', 'Styling für Webseiten.', ['.css']),
  L('rust', 'Rust', 'rust', 'popular', 4, '🦀', 'main.rs', 'Speichersicherheit ohne Garbage Collector.'),
  L('go', 'Go', 'go', 'popular', 4, '🐹', 'main.go', 'Einfach, schnell, gut für Backend.'),
  L('java', 'Java', 'java', 'popular', 4, '☕', 'Main.java', 'Klassiker der Enterprise-Entwicklung.'),
  L('cpp', 'C++', 'cpp', 'popular', 4, '➕', 'main.cpp', 'Performant und vielseitig. Überall im Einsatz.'),
  L('csharp', 'C#', 'csharp', 'popular', 4, '🎯', 'Main.cs', 'Microsofts moderne Sprache.'),
  L('sql', 'SQL', 'sql', 'popular', 1, '🗄️', 'query.sql', 'Sprache für Datenbanken.'),
  L('lua', 'Lua', 'lua', 'popular', 1, '🌙', 'main.lua', 'Leichtgewichtige Skriptsprache.'),

  // === Web ===
  L('jsx', 'JSX', 'javascript', 'web', 1, '⚛️', 'App.jsx', 'JavaScript mit React-Syntax.'),
  L('tsx', 'TSX', 'typescript', 'web', 2, '⚛️', 'App.tsx', 'TypeScript + JSX.'),
  L('vue', 'Vue', 'html', 'web', 1, '💚', 'App.vue', 'Progressives JS-Framework.'),
  L('svelte', 'Svelte', 'html', 'web', 1, '🔥', 'App.svelte', 'Compiler-basiertes UI-Framework.'),
  L('astro', 'Astro', 'html', 'web', 1, '🚀', 'index.astro', 'Content-fokussiertes Web-Framework.'),
  L('mdx', 'MDX', 'markdown', 'web', 1, '📝', 'post.mdx', 'Markdown mit JSX.'),
  L('scss', 'SCSS', 'scss', 'web', 4, '💅', 'style.scss', 'CSS mit Superkräften.'),
  L('less', 'Less', 'less', 'web', 4, '🎀', 'style.less', 'CSS-Präprozessor.'),
  L('php', 'PHP', 'php', 'web', 1, '🐘', 'index.php', 'Webseitensprache. Treibt WordPress.'),
  L('coffeescript', 'CoffeeScript', 'coffeescript', 'web', 2, '☕', 'main.coffee', 'Python-inspiriertes JavaScript.'),

  // === Systems ===
  L('c', 'C', 'c', 'systems', 4, '🔤', 'main.c', 'Mutter aller Sprachen.'),
  L('rust-sys', 'Rust', 'rust', 'systems', 4, '🦀', 'main.rs', 'Speichersicherheit ohne GC.'),
  L('go-sys', 'Go', 'go', 'systems', 4, '🐹', 'main.go', 'Einfach, schnell, nebenläufig.'),
  L('zig', 'Zig', 'zig', 'systems', 4, '⚡', 'main.zig', 'C-Alternative ohne Hidden Control Flow.'),
  L('v', 'V', 'v', 'systems', 4, '🅥', 'main.v', 'Einfach wie Go, schnell wie C.'),
  L('nim', 'Nim', 'nim', 'systems', 4, '👑', 'main.nim', 'Python-Syntax, C-Performance.'),
  L('d', 'D', 'd', 'systems', 4, '◉', 'main.d', 'C++ mit Verbesserungen.'),
  L('carbon', 'Carbon', 'cpp', 'systems', 4, '🌱', 'main.carbon', 'C++ Nachfolger (experimentell).'),
  L('mojo', 'Mojo', 'python', 'systems', 4, '🔥', 'main.mojo', 'AI-Sprache von Modular.'),
  L('pony', 'Pony', 'pony', 'systems', 4, '🐴', 'main.pony', 'Actor-basiert, typsicher.'),
  L('hare', 'Hare', 'hare', 'systems', 4, '🐰', 'main.ha', 'Einfache Systemsprache.'),
  L('crystal', 'Crystal', 'crystal', 'systems', 4, '💎', 'main.cr', 'Ruby-Syntax, C-Geschwindigkeit.'),

  // === JVM ===
  L('java-jvm', 'Java', 'java', 'jvm', 4, '☕', 'Main.java', 'Klassiker der Enterprise-Welt.'),
  L('kotlin', 'Kotlin', 'kotlin', 'jvm', 4, '🟪', 'Main.kt', 'Moderne JVM-Sprache. Android-First.'),
  L('scala', 'Scala', 'scala', 'jvm', 4, '🔴', 'Main.scala', 'OOP + FP auf der JVM.'),
  L('groovy', 'Groovy', 'groovy', 'jvm', 4, '🟢', 'main.groovy', 'Dynamisch auf der JVM.'),
  L('clojure', 'Clojure', 'clojure', 'jvm', 4, '🍀', 'main.clj', 'Lisp auf der JVM.'),
  L('ceylon', 'Ceylon', 'java', 'jvm', 4, '🪙', 'main.ceylon', 'JVM-Sprache von Red Hat.'),
  L('gosu', 'Gosu', 'java', 'jvm', 4, '🟧', 'main.gs', 'Pragmatische JVM-Sprache.'),
  L('xtend', 'Xtend', 'java', 'jvm', 4, '🟫', 'main.xtend', 'Java mit moderner Syntax.'),

  // === .NET / CLR ===
  L('cs-clr', 'C#', 'csharp', 'clr', 4, '🎯', 'Main.cs', 'Microsofts moderne Sprache.'),
  L('fsharp', 'F#', 'fsharp', 'clr', 4, '🦋', 'Main.fs', 'Funktionale .NET-Sprache.'),
  L('vbnet', 'VB.NET', 'vb', 'clr', 4, '🟦', 'Main.vb', 'Visual Basic für .NET.'),
  L('powershell', 'PowerShell', 'powershell', 'clr', 4, '🔵', 'script.ps1', 'Microsofts Shell.'),
  L('bosque', 'Bosque', 'typescript', 'clr', 4, '🌳', 'main.bsq', 'Microsofts experimentelle Sprache.'),

  // === Scripting ===
  L('python-scr', 'Python', 'python', 'scripting', 1, '🐍', 'main.py', 'Vielseitig, einfach, mächtig.'),
  L('ruby', 'Ruby', 'ruby', 'scripting', 1, '💎', 'main.rb', 'Elegant, lesbar, produktiv.'),
  L('perl', 'Perl', 'perl', 'scripting', 3, '🐪', 'main.pl', 'Schweizer Taschenmesser der Textverarbeitung.'),
  L('php-scr', 'PHP', 'php', 'scripting', 1, '🐘', 'index.php', 'Treibt 75% des Webs.'),
  L('lua-scr', 'Lua', 'lua', 'scripting', 1, '🌙', 'main.lua', 'Spiele-Standard.'),
  L('tcl', 'Tcl', 'tcl', 'scripting', 3, '🪁', 'main.tcl', 'Tool Command Language.'),
  L('r', 'R', 'r', 'scripting', 1, '📈', 'main.r', 'Statistik und Data Science.'),
  L('julia', 'Julia', 'julia', 'scripting', 4, '🟣', 'main.jl', 'Wissenschaftliches Rechnen.'),
  L('matlab', 'MATLAB', 'matlab', 'scripting', 4, '🔢', 'main.m', 'Numerisches Rechnen.'),
  L('octave', 'Octave', 'matlab', 'scripting', 4, '🟢', 'main.m', 'MATLAB-Alternative (Open Source).'),
  L('awk', 'AWK', 'awk', 'scripting', 3, '🦅', 'main.awk', 'Textverarbeitung in der Pipeline.'),
  L('bash', 'Bash', 'shell', 'scripting', 4, '💲', 'main.sh', 'Die Standard-Unix-Shell.'),
  L('fish', 'Fish', 'shell', 'scripting', 4, '🐠', 'main.fish', 'Friendly Interactive Shell.'),
  L('zsh', 'Zsh', 'shell', 'scripting', 4, '🅉', 'main.zsh', 'Z-Shell, macOS-Default.'),

  // === Functional ===
  L('haskell', 'Haskell', 'haskell', 'functional', 4, '🎩', 'Main.hs', 'Reine funktionale Programmierung.'),
  L('ocaml', 'OCaml', 'ocaml', 'functional', 4, '🐫', 'main.ml', 'Funktional mit starker Typisierung.'),
  L('erlang', 'Erlang', 'erlang', 'functional', 4, '📞', 'main.erl', 'Telekommunikations-Legende.'),
  L('elixir', 'Elixir', 'elixir', 'functional', 4, '💧', 'main.ex', 'Modernes Erlang.'),
  L('fsharp-fn', 'F#', 'fsharp', 'functional', 4, '🦋', 'Main.fs', 'Funktional auf .NET.'),
  L('scheme', 'Scheme', 'scheme', 'functional', 1, '🎼', 'main.scm', 'Minimalistisches Lisp.'),
  L('racket', 'Racket', 'scheme', 'functional', 4, '🏓', 'main.rkt', 'Lisp-Derivat für PL-Forschung.'),
  L('lisp', 'Common Lisp', 'lisp', 'functional', 4, '👁️', 'main.lisp', 'Die Ur-Funktionensprache.'),
  L('elm', 'Elm', 'elm', 'functional', 2, '🌳', 'Main.elm', 'Funktional fürs Web.'),
  L('purescript', 'PureScript', 'haskell', 'functional', 4, '🟢', 'Main.purs', 'Haskell fürs Web.'),
  L('rescript', 'ReScript', 'rescript', 'functional', 2, '🟠', 'Main.res', 'Typsicheres JavaScript.'),
  L('livescript', 'LiveScript', 'livescript', 'functional', 2, '☕', 'main.ls', 'CoffeeScript-Nachfolger.'),

  // === Mobile ===
  L('swift', 'Swift', 'swift', 'mobile', 4, '🐦', 'main.swift', 'iOS/macOS von Apple.'),
  L('kotlin-mob', 'Kotlin', 'kotlin', 'mobile', 4, '🟪', 'Main.kt', 'Android-First Sprache.'),
  L('objectivec', 'Objective-C', 'objective-c', 'mobile', 4, '🅞', 'main.m', 'Apples ältere Sprache.'),
  L('dart', 'Dart', 'dart', 'mobile', 4, '🎯', 'main.dart', 'Flutter-Programmiersprache.'),

  // === Assembly ===
  L('x86asm', 'x86 Assembly', 'asm', 'assembly', 4, '🖥️', 'main.asm', 'Low-Level x86.'),
  L('armasm', 'ARM Assembly', 'asm', 'assembly', 4, '💪', 'main.s', 'Mobile-CPUs.'),
  L('mipsasm', 'MIPS Assembly', 'asm', 'assembly', 4, '🏔️', 'main.s', 'RISC-Architektur.'),
  L('riscv', 'RISC-V Assembly', 'asm', 'assembly', 4, '🟢', 'main.s', 'Open-Source ISA.'),
  L('wasm', 'WebAssembly Text', 'wasm', 'assembly', 4, '🕸️', 'main.wat', 'Low-Level fürs Web.'),
  L('nasm', 'NASM', 'nasm', 'assembly', 4, '🔧', 'main.asm', 'Netwide Assembler.'),

  // === Data/ML ===
  L('sql-data', 'SQL', 'sql', 'data', 1, '🗄️', 'query.sql', 'Datenbanken abfragen.'),
  L('python-data', 'Python', 'python', 'data', 1, '🐍', 'main.py', 'ML-Standard.'),
  L('r-data', 'R', 'r', 'data', 1, '📈', 'main.r', 'Statistik.'),
  L('julia-data', 'Julia', 'julia', 'data', 4, '🟣', 'main.jl', 'Wissenschaftliches Rechnen.'),
  L('prolog', 'Prolog', 'prolog', 'data', 4, '🤔', 'main.pl', 'Logische Programmierung.'),

  // === Esoteric ===
  L('brainfuck', 'Brainfuck', 'plaintext', 'esoteric', 1, '🧠', 'main.bf', '8 Zeichen, maximal verwirrend.'),
  L('whitespace', 'Whitespace', 'plaintext', 'esoteric', 1, '⬜', 'main.ws', 'Programme aus Leerzeichen.'),
  L('befunge', 'Befunge', 'plaintext', 'esoteric', 4, '🕹️', 'main.bf', '2D-Programmierung.'),
  L('rockstar', 'Rockstar', 'plaintext', 'esoteric', 4, '🎸', 'main.rock', 'Programmieren wie Songtexte.'),
  L('chef', 'Chef', 'plaintext', 'esoteric', 4, '👨‍🍳', 'main.chef', 'Code wie Kochrezepte.'),
  L('shakespeare', 'Shakespeare', 'plaintext', 'esoteric', 4, '🎭', 'main.spl', 'Code wie Shakespeare-Stücke.'),
  L('lolcode', 'LOLCODE', 'plaintext', 'esoteric', 4, '🐱', 'main.lol', 'I CAN HAS CHEEZBURGER.'),
  L('malbolge', 'Malbolge', 'plaintext', 'esoteric', 4, '🤯', 'main.mb', 'Sollte unmöglich zu programmieren sein.'),
  L('deadfish', 'Deadfish', 'plaintext', 'esoteric', 4, '🐟', 'main.df', '4 Befehle, ein Akku.'),
  L('hq9plus', 'HQ9+', 'plaintext', 'esoteric', 4, '➕', 'main.hq9', '4 Befehle für "Hello World".'),
  L('intercal', 'INTERCAL', 'plaintext', 'esoteric', 4, '😵', 'main.i', 'Parodie auf alle anderen.'),
  L('false', 'FALSE', 'plaintext', 'esoteric', 4, '❌', 'main.f', 'Forth-inspiriertes Esolang.'),
  L('piet', 'Piet', 'plaintext', 'esoteric', 4, '🎨', 'main.png', 'Programme als Bilder.'),
  L('ook', 'Ook!', 'plaintext', 'esoteric', 4, '🦍', 'main.ook', 'Für Orang-Utans.'),
  L('brainflak', 'Brain-Flak', 'plaintext', 'esoteric', 4, '🥞', 'main.bf', 'Nur Klammern.'),
  L('aheui', '아희', 'plaintext', 'esoteric', 4, '🇰🇷', 'main.aheui', 'Koreanisches Esolang.'),

  // === Legacy ===
  L('cobol', 'COBOL', 'cobol', 'legacy', 4, '💼', 'main.cbl', 'Banken laufen darauf.'),
  L('fortran', 'Fortran', 'fortran', 'legacy', 4, '🧮', 'main.f90', 'Wissenschaftliches Rechnen seit 1957.'),
  L('pascal', 'Pascal', 'pascal', 'legacy', 4, '🔺', 'main.pas', 'Lehrsprache der 80er.'),
  L('ada', 'Ada', 'ada', 'legacy', 4, '🪖', 'main.adb', 'Militär- und Luftfahrt-Standard.'),
  L('basic', 'BASIC', 'basic', 'legacy', 4, '🅱️', 'main.bas', 'Anfänger-Sprache der 80er.'),
  L('logo', 'Logo', 'logo', 'legacy', 3, '🐢', 'main.logo', 'Die Schildkröten-Sprache.'),
  L('algol', 'Algol', 'plaintext', 'legacy', 4, '🔷', 'main.alg', 'Vorfahre vieler moderner Sprachen.'),
  L('pl1', 'PL/I', 'plaintext', 'legacy', 4, '🟦', 'main.pli', 'IBM Enterprise-Klassiker.'),
  L('mumps', 'MUMPS', 'plaintext', 'legacy', 4, '🏥', 'main.m', 'Treibt Healthcare-Systeme.'),
  L('snobol', 'SNOBOL', 'plaintext', 'legacy', 4, '❄️', 'main.sno', 'Pattern Matching Sprache.'),

  // === Other ===
  L('forth', 'Forth', 'forth', 'other', 3, '📚', 'main.fth', 'Stack-basiert, retro.'),
  L('rebol', 'Rebol', 'plaintext', 'other', 4, '🟥', 'main.reb', 'Messaging-Sprache.'),
  L('red', 'Red', 'plaintext', 'other', 4, '🟥', 'main.red', 'Rebol-Nachfolger.'),
  L('io', 'Io', 'io', 'other', 4, '🛰️', 'main.io', 'Prototypen-basiert.'),
  L('smalltalk', 'Smalltalk', 'smalltalk', 'other', 4, '🟨', 'main.st', 'OOP-Urvater.'),
  L('self', 'Self', 'plaintext', 'other', 4, '🪞', 'main.self', 'Prototypen-OOP.'),
  L('pharo', 'Pharo', 'smalltalk', 'other', 4, '🐻', 'main.st', 'Smalltalk-Derivat.'),
  L('factor', 'Factor', 'plaintext', 'other', 4, '🧱', 'main.factor', 'Stack-basiert, concatenativ.'),
  L('sml', 'Standard ML', 'sml', 'other', 4, '🔢', 'main.sml', 'Funktional, akademisch.'),
  L('abc', 'ABC', 'plaintext', 'other', 4, '🅰️', 'main.abc', 'Pythons Vorgänger.'),
]

export const POPULAR_IDS = [
  'javascript',
  'typescript',
  'python',
  'html',
  'css',
  'rust',
  'go',
  'java',
  'cpp',
  'sql',
  'lua',
  'brainfuck',
]

export const getLanguageById = (id: string): Language | undefined => {
  return LANGUAGES.find((l) => l.id === id)
}

export const getLanguagesByCategory = (category: LanguageCategory): Language[] => {
  return LANGUAGES.filter((l) => l.category === category)
}

export const getTierLabel = (tier: 1 | 2 | 3 | 4): string => {
  switch (tier) {
    case 1:
      return 'Run'
    case 2:
      return 'Transpile'
    case 3:
      return 'Interpret'
    case 4:
      return 'Info'
  }
}

export const getTierColor = (tier: 1 | 2 | 3 | 4): string => {
  switch (tier) {
    case 1:
      return 'var(--success)'
    case 2:
      return 'var(--accent)'
    case 3:
      return 'var(--warning)'
    case 4:
      return 'var(--text-muted)'
  }
}
