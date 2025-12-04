"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="navbar">
      <Link href="/">Início</Link>
      <Link href="/cartas">Cartas</Link>
      <Link href="/cadastrar">Cadastrar</Link>
    </nav>
  );
}
