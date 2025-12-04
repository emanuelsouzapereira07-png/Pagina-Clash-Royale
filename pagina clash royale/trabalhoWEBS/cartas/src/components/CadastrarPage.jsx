"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function CadastrarPage() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    nome: "",
    raridade: "",
    custo: "",
    tipo: "",
    descricao: "", 
    forteContra: "",
    fracoContra: "",
    funcaoDeck: "",
    imagem: null,
    vida: "",
    dano: "",
    velocidade: "",
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData({
      ...formData,
      [name]: files ? files[0] : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.nome || !formData.tipo || !formData.raridade) {
      alert("Preencha todos os campos obrigatórios!");
      return;
    }

    const data = new FormData();
    for (const key in formData) data.append(key, formData[key]);

    const response = await fetch("/api/cartas", {
      method: "POST",
      body: data,
    });

    if (!response.ok) {
      alert("Erro ao cadastrar!");
      return;
    }

    alert("Carta cadastrada com sucesso!");
    router.push("/cartas");
  };

  return (
    <div className="cad-container">
      <div className="cad-card">
        <h2 className="cad-title">📥 Cadastrar Nova Carta</h2>

        <form onSubmit={handleSubmit}>
          <label className="cad-label">Nome da Carta *</label>
          <input
            type="text"
            name="nome"
            className="cad-input"
            placeholder="Ex: Mega Cavaleiro"
            onChange={handleChange}
          />

          <label className="cad-label">Imagem da Carta *</label>
          <label className="cad-upload">
            <span>📤 Clique para selecionar imagem</span>
            <input type="file" name="imagem" onChange={handleChange} />
          </label>

          <div className="cad-grid-2">
            <div>
              <label className="cad-label">Tipo *</label>
              <select name="tipo" className="cad-input" onChange={handleChange}>
                <option value="">Selecione...</option>
                <option>Tropa</option>
                <option>Feitiço</option>
                <option>Construção</option>
              </select>
            </div>

            <div>
              <label className="cad-label">Raridade *</label>
              <select
                name="raridade"
                className="cad-input"
                onChange={handleChange}
              >
                <option value="">Selecione...</option>
                <option>Comum</option>
                <option>Rara</option>
                <option>Épica</option>
                <option>Lendária</option>
              </select>
            </div>
          </div>

          <div className="cad-grid-2">
            <div>
              <label className="cad-label">Custo de Elixir *</label>
              <input
                type="number"
                name="custo"
                className="cad-input"
                placeholder="0–10"
                min="0"
                max="10"
                onChange={handleChange}
              />
            </div>

            <div>
              <label className="cad-label">Vida</label>
              <input
                type="number"
                name="vida"
                className="cad-input"
                placeholder="Ex: 3000"
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="cad-grid-2">
            <div>
              <label className="cad-label">Dano</label>
              <input
                type="number"
                name="dano"
                className="cad-input"
                placeholder="Ex: 500"
                onChange={handleChange}
              />
            </div>

            <div>
              <label className="cad-label">Velocidade</label>
              <select
                name="velocidade"
                className="cad-input"
                onChange={handleChange}
              >
                <option value="">Selecione...</option>
                <option>Lenta</option>
                <option>Média</option>
                <option>Rápida</option>
              </select>
            </div>
          </div>

          <label className="cad-label">Descrição *</label>
          <textarea
            name="descricao"
            className="cad-textarea"
            placeholder="Descreva as características da carta..."
            onChange={handleChange}
          />

          <label className="cad-label">Forte Contra</label>
          <input
            type="text"
            name="forteContra"
            className="cad-input"
            placeholder="Ex: Exércitos, Porco Montado"
            onChange={handleChange}
          />

          <label className="cad-label">Fraco Contra</label>
          <input
            type="text"
            name="fracoContra"
            className="cad-input"
            placeholder="Ex: P.E.K.K.A, Torre Inferno"
            onChange={handleChange}
          />

          <label className="cad-label">Função no Deck</label>
          <input
            type="text"
            name="funcaoDeck"
            className="cad-input"
            placeholder="Ex: Defesa forte com contra-ataque"
            onChange={handleChange}
          />

          <div className="cad-buttons">
            <button type="submit" className="btn-save">💾 Salvar Carta</button>

            <button
              type="button"
              className="btn-cancel"
              onClick={() => router.push("/cartas")}
            >
              Cancelar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
