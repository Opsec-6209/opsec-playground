import type { LanguageId } from '../../types'

const E: Record<string, string> = {
  // === Popular ===
  javascript: `// JavaScript – Hello World
console.log('Hello, World!')

// Funktion
function greet(name) {
  return \`Hi \${name}!\`
}

console.log(greet('CodePlay'))

// Loop
for (let i = 1; i <= 5; i++) {
  console.log(\`Count: \${i}\`)
}`,

  typescript: `// TypeScript – Hello World
function greet(name: string): string {
  return \`Hello, \${name}!\`
}

console.log(greet('World'))
console.log(greet('CodePlay'))

// Type-Safe Array
const numbers: number[] = [1, 2, 3, 4, 5]
const doubled = numbers.map((n: number) => n * 2)
console.log('Doubled:', doubled)`,

  python: `# Python – Hello World
print("Hello, World!")

def greet(name):
    return f"Hi, {name}!"

print(greet("CodePlay"))

# Loop
for i in range(1, 6):
    print(f"Count: {i}")`,

  html: `<!-- HTML – Hello World -->
<h1>Hello, World!</h1>
<p>Willkommen bei <strong>CodePlay</strong>.</p>

<button onclick="alert('Klick!')">Klick mich</button>`,

  css: `/* CSS – Hello World */
body {
  font-family: system-ui, sans-serif;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea, #764ba2);
  color: white;
}

h1 {
  font-size: 3rem;
  text-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
}`,

  rust: `// Rust – Hello World
fn main() {
    println!("Hello, World!");
    let name = "CodePlay";
    println!("Welcome to {}!", name);

    // Loop
    for i in 1..=5 {
        println!("Count: {}", i);
    }
}`,

  go: `// Go – Hello World
package main

import "fmt"

func main() {
    fmt.Println("Hello, World!")
    fmt.Println("Welcome to CodePlay!")

    for i := 1; i <= 5; i++ {
        fmt.Printf("Count: %d\\n", i)
    }
}`,

  java: `// Java – Hello World
public class Main {
    public static void main(String[] args) {
        System.out.println("Hello, World!");
        System.out.println("Welcome to CodePlay!");

        for (int i = 1; i <= 5; i++) {
            System.out.println("Count: " + i);
        }
    }
}`,

  cpp: `// C++ – Hello World
#include <iostream>
using namespace std;

int main() {
    cout << "Hello, World!" << endl;
    cout << "Welcome to CodePlay!" << endl;

    for (int i = 1; i <= 5; i++) {
        cout << "Count: " << i << endl;
    }
    return 0;
}`,

  csharp: `// C# – Hello World
using System;

class Program {
    static void Main() {
        Console.WriteLine("Hello, World!");
        Console.WriteLine("Welcome to CodePlay!");

        for (int i = 1; i <= 5; i++) {
            Console.WriteLine($"Count: {i}");
        }
    }
}`,

  sql: `-- SQL – Hello World
SELECT 'Hello, World!' AS greeting;

-- Tabelle erstellen und abfragen
CREATE TABLE users (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    age INTEGER
);

INSERT INTO users (name, age) VALUES
    ('Alice', 30),
    ('Bob', 25),
    ('CodePlay', 99);

SELECT * FROM users WHERE age >= 25 ORDER BY name;`,

  lua: `-- Lua – Hello World
print("Hello, World!")

local function greet(name)
    return "Hi, " .. name .. "!"
end

print(greet("CodePlay"))

for i = 1, 5 do
    print("Count: " .. i)
end`,

  brainfuck: `+[-->+++++<]>.              H (72 = 24+48)
>+++++ +++++ ++.             e (101)
>+++ .                      l (108)
>+++ .                      l (108)
>++ +++++ +++++ +.          o (111)
>+++++ +++++ ++.            , (44)
>+++++ +.                   space (32)
>++ +++++ +++++ ++.         W (87)
>+++ .                      o (111)
>+++ +++++ +++++ +.         r (114)
>+++ +.                     l (108)
>+++ .                      d (100)
>+++ .                      ! (33)
<+[--->+++++<]>+.            \\n`,

  whitespace: `   \t \t  \n\t\n  \t\t\t \t \n \n\n\t   \n \n\n\nHallo Welt`,

  // === Web ===
  jsx: `// JSX / React – Hello World
function App() {
  return (
    <div>
      <h1>Hello, World!</h1>
      <p>Willkommen bei CodePlay.</p>
    </div>
  )
}

console.log("App-Komponente:", App)`,

  tsx: `// TSX / React + TypeScript – Hello World
interface Props {
  name: string
}

function Greeting({ name }: Props) {
  return <h1>Hello, {name}!</h1>
}

console.log("Type:", typeof Greeting)`,

  vue: `<template>
  <div>
    <h1>{{ message }}</h1>
  </div>
</template>

<script>
export default {
  data() {
    return { message: 'Hello, World!' }
  }
}
</script>`,

  svelte: `<script>
  let name = 'World';
</script>

<h1>Hello, {name}!</h1>

<style>
  h1 {
    color: #ff3e00;
  }
</style>`,

  astro: `---
// Astro – Frontmatter
const name = 'World';
---

<h1>Hello, {name}!</h1>
<p>Built with Astro.</p>`,

  mdx: `# MDX – Markdown + JSX

Willkommen bei **CodePlay** mit MDX.

## Features
- Markdown
- JSX inline
- <button onClick={() => alert('Hi!')}>Klick</button>`,

  scss: `// SCSS – Hello World
$primary: #5b5bf5;
$radius: 12px;

.card {
  background: white;
  border-radius: $radius;
  padding: 24px;

  h1 {
    color: $primary;
  }

  &:hover {
    transform: translateY(-2px);
  }
}`,

  less: `// Less – Hello World
@primary: #5b5bf5;
@radius: 12px;

.card {
  background: white;
  border-radius: @radius;

  h1 {
    color: @primary;
  }
}`,

  php: `<?php
// PHP – Hello World
echo "Hello, World!\\n";

function greet($name) {
    return "Hi, $name!";
}

echo greet("CodePlay") . "\\n";

for ($i = 1; $i <= 5; $i++) {
    echo "Count: $i\\n";
}
?>`,

  coffeescript: `# CoffeeScript – Hello World
greet = (name) -> "Hello, #{name}!"

console.log greet("World")
console.log greet("CodePlay")

for i in [1..5]
  console.log "Count: #{i}"`,

  livescript: `# LiveScript – Hello World
greet = (name) -> "Hello, #name!"

console.log(greet("World"))
console.log(greet("CodePlay"))

for i in [1 to 5]
  console.log "Count: #i"`,

  // === Scripting ===
  ruby: `# Ruby – Hello World
puts "Hello, World!"

def greet(name)
  "Hi, #{name}!"
end

puts greet("CodePlay")

(1..5).each do |i|
  puts "Count: #{i}"
end`,

  perl: `# Perl – Hello World
print "Hello, World!\\n";

sub greet {
  my $name = shift;
  return "Hi, $name!";
}

print greet("CodePlay"), "\\n";

for my $i (1..5) {
  print "Count: $i\\n";
}`,

  tcl: `# Tcl – Hello World
puts "Hello, World!"

proc greet {name} {
  return "Hi, $name!"
}

puts [greet "CodePlay"]

for {set i 1} {$i <= 5} {incr i} {
  puts "Count: $i"
}`,

  r: `# R – Hello World
print("Hello, World!")

greet <- function(name) {
  paste0("Hi, ", name, "!")
}

print(greet("CodePlay"))

for (i in 1:5) {
  print(paste0("Count: ", i))
}`,

  julia: `# Julia – Hello World
println("Hello, World!")

function greet(name)
    "Hi, $name!"
end

println(greet("CodePlay"))

for i in 1:5
    println("Count: $i")
end`,

  bash: `#!/bin/bash
# Bash – Hello World
echo "Hello, World!"
echo "Welcome to CodePlay!"

for i in 1 2 3 4 5; do
  echo "Count: $i"
done`,

  // === Functional ===
  haskell: `-- Haskell – Hello World
main = do
  putStrLn "Hello, World!"
  putStrLn (greet "CodePlay")
  mapM_ (\\i -> putStrLn $ "Count: " ++ show i) [1..5]

greet :: String -> String
greet name = "Hi, " ++ name ++ "!"`,

  ocaml: `(* OCaml – Hello World *)
let () =
  print_endline "Hello, World!";
  print_endline "Welcome to CodePlay!";
  for i = 1 to 5 do
    Printf.printf "Count: %d\\n" i
  done`,

  erlang: `% Erlang – Hello World
-module(hello).
-export([main/0]).

main() ->
    io:format("Hello, World!~n"),
    io:format("Welcome to CodePlay!~n"),
    [io:format("Count: ~p~n", [I]) || I <- lists:seq(1, 5)].`,

  elixir: `# Elixir – Hello World
defmodule Hello do
  def greet(name), do: "Hi, #{name}!"
end

IO.puts "Hello, World!"
IO.puts Hello.greet("CodePlay")

for i <- 1..5, do: IO.puts("Count: #{i}")`,

  fsharp: `// F# – Hello World
printfn "Hello, World!"

let greet name = $"Hi, {name}!"
printfn "%s" (greet "CodePlay")

[1..5] |> List.iter (fun i -> printfn "Count: %d" i)`,

  scheme: `;; Scheme – Hello World
(define (greet name)
  (string-append "Hi, " name "!"))

(display "Hello, World!")
(newline)
(display (greet "CodePlay"))
(newline)

(define (loop i n)
  (if (<= i n)
      (begin
        (display "Count: ")
        (display i)
        (newline)
        (loop (+ i 1) n))))

(loop 1 5)`,

  racket: `#lang racket
; Racket – Hello World
(define (greet name)
  (string-append "Hi, " name "!"))

(displayln "Hello, World!")
(displayln (greet "CodePlay"))

(for ([i (in-range 1 6)])
  (displayln (string-append "Count: " (number->string i))))`,

  lisp: `;; Common Lisp – Hello World
(defun greet (name)
  (format nil "Hi, ~a!" name))

(format t "Hello, World!~%")
(format t "~a~%" (greet "CodePlay"))

(loop for i from 1 to 5 do
      (format t "Count: ~a~%" i))`,

  elm: `-- Elm – Hello World
import Html exposing (text)

main =
  text "Hello, World!"`,

  purescript: `module Main where

import Prelude
import Effect.Console (log)

main = do
  log "Hello, World!"
  log ("Welcome to CodePlay!")

greet :: String -> String
greet name = "Hi, " <> name <> "!"`,

  rescript: `// ReScript – Hello World
let greet = (name: string): string => "Hello, " ++ name ++ "!"

Console.log("Hello, World!")
Console.log(greet("CodePlay"))`,

  // === Systems ===
  c: `// C – Hello World
#include <stdio.h>

int main() {
    printf("Hello, World!\\n");
    printf("Welcome to CodePlay!\\n");

    for (int i = 1; i <= 5; i++) {
        printf("Count: %d\\n", i);
    }
    return 0;
}`,

  zig: `// Zig – Hello World
const std = @import("std");

pub fn main() !void {
    const stdout = std.io.getStdOut().writer();
    try stdout.print("Hello, World!\\n", .{});

    var i: u8 = 1;
    while (i <= 5) : (i += 1) {
        try stdout.print("Count: {d}\\n", .{i});
    }
}`,

  v: `// V – Hello World
fn main() {
    println('Hello, World!')
    println('Welcome to CodePlay!')
    for i in 1..5 {
        println('Count: $i')
    }
}`,

  nim: `# Nim – Hello World
echo "Hello, World!"
echo "Welcome to CodePlay!"

for i in 1..5:
  echo "Count: ", i`,

  d: `// D – Hello World
import std.stdio;

void main() {
    writeln("Hello, World!");
    writeln("Welcome to CodePlay!");

    foreach (i; 1..5) {
        writeln("Count: ", i);
    }
}`,

  // === JVM ===
  kotlin: `// Kotlin – Hello World
fun main() {
    println("Hello, World!")
    println("Welcome to CodePlay!")

    for (i in 1..5) {
        println("Count: $i")
    }
}`,

  scala: `// Scala – Hello World
object Main extends App {
  println("Hello, World!")
  println("Welcome to CodePlay!")

  for (i <- 1 to 5) {
    println(s"Count: $i")
  }
}`,

  groovy: `// Groovy – Hello World
println "Hello, World!"
println "Welcome to CodePlay!"

(1..5).each { i -> println "Count: $i" }`,

  clojure: `;; Clojure – Hello World
(println "Hello, World!")
(println "Welcome to CodePlay!")

(doseq [i (range 1 6)]
  (println (str "Count: " i)))`,

  // === Mobile ===
  swift: `// Swift – Hello World
print("Hello, World!")
print("Welcome to CodePlay!")

for i in 1...5 {
    print("Count: \\(i)")
}`,

  dart: `// Dart – Hello World
void main() {
  print('Hello, World!');
  print('Welcome to CodePlay!');

  for (var i = 1; i <= 5; i++) {
    print('Count: $i');
  }
}`,

  // === Esoteric ===
  befunge: `>              v
v"Hello, World!"<
>:v
^,_@`,

  rockstar: `// Rockstar – Hello World
Tommy is "World"
Say "Hello, Tommy!"
Say "Welcome to CodePlay!"

Count is 1
While Count <= 5
  Say "Count: " with Count
  Build Count up`,

  chef: `Hello World Souffle.

This prints hello, world!
Ingredients.
72 g hazelnuts
101 g butter
...

Method.
Put hazelnuts into 1st mixing bowl.`,

  shakespeare: `The Hello World Program.

Romeo, a young man with a remarkable patience.
Juliet, a likewise young woman of remarkable grace.
...

Act I: The only act.

Scene: The balcony.

[Enter Romeo and Juliet]`,

  lolcode: `HAI 1.2
  VISIBLE "Hello, World!"
  VISIBLE "Welcome to CodePlay!"

  I HAS A i ITZ 1
  IM IN YR loop
    VISIBLE SMOOSH "Count: " AN i MKAY
    DIFFRINT i AN BIGGR OF i AN 5
    O RLY?
      YA RLY
        GTFO
    OIC
  IM OUTTA YR loop
KTHXBYE`,

  malbolge: '(=<`#9]~6ZY327Uv4-QssFiklBNK;{+s&%$#"!~}{zyx',

  deadfish: `iisiisioiiiisiiiooiiiii
oioo
oioo
oio
oio
iisiisiio`,

  hq9plus: `H
Q
9
+`,

  intercal: `PLEASE DO ,1 <- #13
DO ,1 SUB #1 <- #238
DO ,1 SUB #2 <- #108
...`,

  // === Legacy ===
  cobol: `IDENTIFICATION DIVISION.
PROGRAM-ID. Hello.
PROCEDURE DIVISION.
    DISPLAY 'Hello, World!'.
    DISPLAY 'Welcome to CodePlay!'.
    STOP RUN.`,

  fortran: `program hello
  implicit none
  integer :: i

  print *, "Hello, World!"
  print *, "Welcome to CodePlay!"

  do i = 1, 5
    print *, "Count: ", i
  end do
end program hello`,

  pascal: `program Hello;
begin
  writeln('Hello, World!');
  writeln('Welcome to CodePlay!');

  for i := 1 to 5 do
    writeln('Count: ', i);
end.`,

  ada: `with Ada.Text_IO; use Ada.Text_IO;

procedure Hello is
begin
   Put_Line ("Hello, World!");
   Put_Line ("Welcome to CodePlay!");

   for i in 1 .. 5 loop
      Put_Line ("Count: " & Integer'Image(i));
   end loop;
end Hello;`,

  basic: `10 PRINT "Hello, World!"
20 PRINT "Welcome to CodePlay!"
30 FOR I = 1 TO 5
40   PRINT "Count: "; I
50 NEXT I
60 END`,

  logo: `; Logo – Hello World
print [Hello, World!]
print [Welcome to CodePlay!]

repeat 5 [print (sentence [Count:] repcount)]

; Schildkröte zeichnet ein Quadrat
repeat 4 [fd 100 rt 90]`,

  // === Other ===
  forth: `: hello  ." Hello, World!" CR ;
: greet  ." Hi, "  name @ . ." !" CR ;

hello
." Welcome to CodePlay!" CR

5 0 do
  i 1+ ." Count: " . CR
loop`,

  rebol: `REBOL []
print "Hello, World!"
print "Welcome to CodePlay!"

greet: func [name] [rejoin ["Hi, " name "!"]]
print greet "CodePlay"

repeat i 5 [print rejoin ["Count: " i]]`,

  io: `// Io – Hello World
"Hello, World!" println
"Welcome to CodePlay!" println

for(i, 1, 5, "Count: " .. i asString println)`,

  smalltalk: `"Hello, World!" displayNl.
'Welcome to CodePlay!' displayNl.

1 to: 5 do: [:i |
  ('Count: ', i printString) displayNl
].`,

  factor: `! Factor – Hello World
"Hello, World!" print
"Welcome to CodePlay!" print

5 [1,b] [ [ "Count: " write . ] each ] bi`,

  sml: `(* Standard ML – Hello World *)
print "Hello, World!\\n";
print "Welcome to CodePlay!\\n";`,

  // === Data ===
  prolog: `% Prolog – Hello World
:- initialization(main).
main :-
    write('Hello, World!'), nl,
    write('Welcome to CodePlay!'), nl,
    forall(between(1, 5, I), format("Count: ~d~n", [I])).`,

  matlab: `% MATLAB – Hello World
disp('Hello, World!')
disp('Welcome to CodePlay!')

for i = 1:5
    fprintf('Count: %d\\n', i)
end`,

  octave: `% Octave – Hello World
disp('Hello, World!')
disp('Welcome to CodePlay!')

for i = 1:5
    printf('Count: %d\\n', i)
endfor`,

  awk: `# AWK – Hello World
BEGIN {
  print "Hello, World!"
  print "Welcome to CodePlay!"
  for (i = 1; i <= 5; i++) print "Count: " i
}`,

  // === Assembly ===
  x86asm: `; x86 Assembly – Hello World (Linux)
section .data
    msg db "Hello, World!", 10
    len equ $ - msg

section .text
    global _start

_start:
    mov eax, 4
    mov ebx, 1
    mov ecx, msg
    mov edx, len
    int 0x80

    mov eax, 1
    xor ebx, ebx
    int 0x80`,

  wasm: `(module
  (import "env" "log" (func $log (param i32)))
  (memory (export "memory") 1)
  (data (i32.const 8) "Hello, World!")
  (func (export "hello")
    i32.const 8
    call $log))`,

  // === .NET ===
  vbnet: `Module Module1
    Sub Main()
        Console.WriteLine("Hello, World!")
        Console.WriteLine("Welcome to CodePlay!")
    End Sub
End Module`,

  powershell: `# PowerShell – Hello World
Write-Host "Hello, World!"
Write-Host "Welcome to CodePlay!"

1..5 | ForEach-Object {
  Write-Host "Count: $_"
}`,

  // Fallback für alle anderen Sprachen
  default: `// Hello, World!
// Willkommen bei CodePlay.
// Drücke "Run" um den Code auszuführen (sofern unterstützt).
`,
}

export const getExample = (id: LanguageId): string => {
  return E[id] ?? E.default
}
