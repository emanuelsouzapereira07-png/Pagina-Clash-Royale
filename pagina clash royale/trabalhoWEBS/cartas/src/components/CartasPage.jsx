"use client";
import React, { useState } from "react";
import Modal from "./Modal";
import { useCartas } from "@/app/data/cartasContext";

export default function CartasPage() {
  const { cartas } = useCartas();
  const [filtro, setFiltro] = useState("Todas");
  const [busca, setBusca] = useState("");
  const [modalCarta, setModalCarta] = useState(null);

  const tiposFiltro = ["Todas", "Tropa", "Feitiço", "Construção"];

  const cartasFiltradas = cartas.filter((carta) => {
    const tipos = Array.isArray(carta.tipo) ? carta.tipo : [carta.tipo];

    const tipoMatch = filtro === "Todas" || tipos.includes(filtro);
    const buscaMatch = carta.nome?.toLowerCase().includes(busca.toLowerCase());

    return tipoMatch && buscaMatch;
  });

  return (
    <main style={{ maxWidth: 1200, width: "100%" }}>
      <div className="search-container">
        <input
          type="text"
          placeholder="Buscar carta..."
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
        />
      </div>

      <div className="filters">
        {tiposFiltro.map((tipo) => (
          <button
            key={tipo}
            className={filtro === tipo ? "active" : ""}
            onClick={() => setFiltro(tipo)}
          >
            {tipo}
          </button>
        ))}
      </div>

      <div className="cards-grid">
        {cartasFiltradas.map((carta) => (
          <div
            className="card"
            key={carta._id || carta.id}
            onClick={() => setModalCarta(carta)}
          >
            <div className="cost">⚡ {carta.custo}</div>
            <div className="title">{carta.nome}</div>

            <div className="badges">

             {/* Badge de Raridade */}
              {(() => {
                const raridade = Array.isArray(carta.raridade)
                  ? carta.raridade[0]
                  : carta.raridade;

                return (
                  <span
                    className={
                      raridade === "Lendária"
                        ? "badge badge-lendaria"
                        : raridade === "Épica"
                        ? "badge badge-epica"
                        : raridade === "Rara"
                        ? "badge badge-rara"
                        : raridade === "Comum"
                        ? "badge badge-comum"
                        : "badge"
                    }
                  >
                    {raridade}
                  </span>
                );
              })()} 


              {/* TIPOS */}
              {(Array.isArray(carta.tipo) ? carta.tipo : [carta.tipo]).map(
                (t) => (
                  <span
                    key={t}
                    className={`badge ${
                      t === "Tropa"
                        ? "badge-tropa"
                        : t === "Feitiço"
                        ? "badge-feitico"
                        : t === "Construção"
                        ? "badge-construcao"
                        : ""
                    }`}
                  >
                    {t}
                  </span>
                )
              )}
            </div>

            <div className="description">{carta.descricao}</div>
            <div className="details-link">
              Clique para ver detalhes completos
            </div>
          </div>
        ))}
      </div>

      <Modal carta={modalCarta} onClose={() => setModalCarta(null)} />
    </main>
  );
}
