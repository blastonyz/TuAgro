import Link from "next/link";
import CategorieCard from "../categories/CategorieCard";
import './styles/fourth.css'

// Destacados: carrusel de categorías sobre el paisaje grabado
const FourthSection = () => {
  return (
    <section className="featured" aria-labelledby="featured-title">
      <div className="featuredInner">
        <header className="featuredHead">
          <p className="eyebrow featuredEyebrow">Destacados</p>
          <h2 id="featured-title" className="featuredTitle">Explorá el catálogo por categoría</h2>
        </header>

        <CategorieCard />

        <div className="featuredFoot">
          <Link href="/productos" className="btn btnSecondaryDark">Ver catálogo</Link>
        </div>
      </div>
    </section>
  );
}

export default FourthSection
