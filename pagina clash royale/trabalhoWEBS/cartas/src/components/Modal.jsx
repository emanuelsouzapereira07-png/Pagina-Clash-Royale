export default function Modal({ carta, onClose }) {
  if (!carta) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>

        {/* IMAGEM */}
        <img src={carta.imagem} alt={carta.nome} className="modal-img" />
        

        {/* TÍTULO E CUSTO */}
        <div className="modal-title-row">
          <h2 className="modal-title">{carta.nome}</h2>

          <div className="modal-cost">⚡ {carta.custo}</div>
        </div>
 
        {/* TIPOS */}
        <div className="modal-types">
          {carta.tipo.map((t, i) => (
            <span key={i} className="modal-type">{t}</span>
          ))}
        </div>

        {/* DESCRIÇÃO */}
        <div className="modal-box">
          {carta.descricao}
        </div>

        {/* FUNÇÃO NO DECK */}
        <div className="modal-box">
          <div className="modal-section-title">🧩 Função no Deck</div>
          {carta.funcao}
        </div>

        {/* FORTE / FRACO */}
        <div className="modal-grid">
          <div className="modal-strong">
            <div className="modal-section-title">👍 Forte Contra</div>
            <ul>
              {carta.forteContra?.map((item, i) => (
                <li key={i}>• {item}</li>
              ))}
            </ul>
          </div>

          <div className="modal-weak">
            <div className="modal-section-title">👎 Fraco Contra</div>
            <ul>
              {carta.fracoContra?.map((item, i) => (
                <li key={i}>• {item}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* MELHORES DECKS */}
        <div className="modal-decks">
          <div className="modal-section-title">🧱 Melhores Decks</div>

          {carta.melhoresDecks?.map((d, i) => (
            <span key={i} className="modal-deck-tag">{d}</span>
          ))}
        </div>

        {/* BOTÃO */}
        <button className="modal-close-btn" onClick={onClose}>
          Fechar
        </button>

      </div>
    </div>
  );
}
