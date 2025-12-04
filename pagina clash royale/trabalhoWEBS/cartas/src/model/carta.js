import mongoose from "mongoose";

const cartaSchema = new mongoose.Schema({
  nome: String,
  raridade: [String],
  tipo: [String],
  custo: Number,
  descricao: String,
  vida: String,
  dano: String,
  velocidade: String,
  forteContra: [String],
  fracoContra: [String],
  funcaoDeck: String,
  imagem: String,
});

export default mongoose.models.Carta || mongoose.model("Carta", cartaSchema);
