import localFont from "next/font/local";
import "./globals.css";
import Header from "./components/header/Header";
import { CartProvider } from "./components/context/CartContext";
import { CategoriesProvider } from "./components/context/CategoriesContext";
import { AuthProvider } from "./components/context/AuthContext";
import Footer from "./components/footer/Footer";
import { WhatsappIcon } from "./components/ui/icons/LineIcons";
import { contact } from "./components/links/links";

// Fuentes OFL servidas desde el repo (licencias en app/fonts/*/OFL.txt)
const dmSerifDisplay = localFont({
  src: "./fonts/dm-serif-display/DMSerifDisplay-Regular.ttf",
  weight: "400",
  style: "normal",
  display: "swap",
  variable: "--font-dm-serif",
  fallback: ["Georgia", "Times New Roman", "serif"],
});

const inter = localFont({
  src: "./fonts/inter/Inter-Variable.ttf",
  weight: "100 900",
  style: "normal",
  display: "swap",
  variable: "--font-inter",
  fallback: ["system-ui", "-apple-system", "Segoe UI", "Roboto", "Arial", "sans-serif"],
});

export const metadata = {
  title: "TuAgro | Agroquímicos, Fertilizantes, Insecticidas y Más",
  description: "Encontrá agroquímicos, fertilizantes, insecticidas y productos agrícolas en TuAgro. Asesoramiento técnico, comercio exterior, compra y venta de insumos, granos y soluciones para tu campo.",
  icons: {
    icon: { url: "/favicon.png", type: "image/png" },
  },
};

// Zoom habilitado: sin maximum-scale ni user-scalable=no
export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#081a11",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es" className={`${dmSerifDisplay.variable} ${inter.variable}`}>
      <body>
        <a href="#contenido" className="skipLink">Saltar al contenido</a>
        <CategoriesProvider>
          <AuthProvider>
            <CartProvider>
              <Header />
              <div id="contenido" tabIndex={-1} className="siteContent">
                {children}
              </div>
              <Footer />
              <a
                href={contact.whatsappHref}
                className="waFloat"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Escribinos por WhatsApp"
              >
                <WhatsappIcon size={30} />
              </a>
            </CartProvider>
          </AuthProvider>
        </CategoriesProvider>
      </body>
    </html>
  );
}
