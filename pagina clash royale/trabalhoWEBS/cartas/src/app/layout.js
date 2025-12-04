import "./globals.css";
import Navbar from "../components/Navbar";
import { CartasProvider } from "./data/cartasContext";

export const metadata = {
  title: "Cartas",
  description: "Gerenciamento de cartas",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-br">
      <body>
        <CartasProvider>
          <Navbar />
          {children}
        </CartasProvider>
      </body>
    </html>
  );
}
