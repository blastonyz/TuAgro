'use client';
import { CldImage } from 'next-cloudinary';
import Link from 'next/link';

const CategorieCardItem = ({ cat }) => {
  return (
    <li className="featuredSlide">
      <Link href={`/productos/${cat.title}`} className="featuredCard">
        <span className="featuredMedia">
          {cat.image ? (
            <CldImage
              width="480"
              height="700"
              src={cat.image}
              alt=""
              sizes="(max-width: 720px) 50vw, 25vw"
              className="featuredImage"
            />
          ) : null}
        </span>
        <span className="featuredName">{cat.title}</span>
      </Link>
    </li>
  );
};

export default CategorieCardItem;
