"use client";

import { createContext, useContext, useState, useEffect } from "react";
import { cartas as cartasIniciais } from "./cartasData";

const CartasContext = createContext();

export function CartasProvider({ children }) {
  const [cartas, setCartas] = useState([]);

  async function carregarCartas() {
    const resp = await fetch("/api/cartas", { cache: "no-store" });
    const cartasDoBanco = await resp.json();

    const cartasCombinadas = [
      ...cartasIniciais,           // cartas fixas do arquivo
      ...cartasDoBanco             // cartas do Mongo
    ];
 
    setCartas(cartasCombinadas);
  }

  useEffect(() => {
    carregarCartas();   // carrega tudo ao iniciar
  }, []);

  function adicionarCarta(novaCarta) {
    setCartas(prev => [...prev, novaCarta]);  
  }

  return (
    <CartasContext.Provider value={{ cartas, adicionarCarta, carregarCartas }}>
      {children}
    </CartasContext.Provider>
  );
}

export function useCartas() {
  return useContext(CartasContext);
}
