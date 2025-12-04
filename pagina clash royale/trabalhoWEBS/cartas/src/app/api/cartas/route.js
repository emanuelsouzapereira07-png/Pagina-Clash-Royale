import { NextResponse } from "next/server";
import connectDB from "@/lib/connectDB";
import Carta from "@/model/carta";
import fs from "fs";
import path from "path";

export async function GET() {
  await connectDB();
  const cartas = await Carta.find({});
  return NextResponse.json(cartas);
}

export async function POST(req) {
  await connectDB();

  const formData = await req.formData();

  const imagem = formData.get("imagem");
  let imagemNome = null;

  if (imagem && imagem.name) {
    const bytes = await imagem.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const ext = path.extname(imagem.name);
    imagemNome = `${Date.now()}${ext}`;

    const caminho = path.join(process.cwd(), "public", "cartas", imagemNome);

    if (!fs.existsSync(path.join(process.cwd(), "public", "cartas"))) {
      fs.mkdirSync(path.join(process.cwd(), "public", "cartas"));
    }

    fs.writeFileSync(caminho, buffer);
  }

  const novaCarta = new Carta({
    nome: formData.get("nome"),
    raridade: [formData.get("raridade")],
    tipo: [formData.get("tipo")],
    custo: Number(formData.get("custo")),
    descricao: formData.get("descricao"),
    vida: formData.get("vida"),
    dano: formData.get("dano"),
    velocidade: formData.get("velocidade"),
    forteContra: formData.get("forteContra")?.split(",").map(i => i.trim()) || [],
    fracoContra: formData.get("fracoContra")?.split(",").map(i => i.trim()) || [],
    funcaoDeck: formData.get("funcaoDeck"),
    imagem: imagemNome ? `/cartas/${imagemNome}` : "/default-card.png"
  });

  await novaCarta.save();

  return NextResponse.json(novaCarta, { status: 201 });
}
