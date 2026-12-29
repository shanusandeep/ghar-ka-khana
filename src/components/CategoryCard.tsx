import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import type { MenuCategory } from "@/lib/menuCategories";

interface CategoryCardProps {
  category: MenuCategory;
  /** Wide tiles sit two to a row on desktop, the rest three to a row */
  wide?: boolean;
}

const CategoryCard = ({ category, wide = false }: CategoryCardProps) => (
  <Link
    to={category.route}
    className={`${category.surface} group relative flex h-full min-h-[21rem] flex-col overflow-hidden p-6 md:p-9 focus-visible:z-10 focus-visible:outline focus-visible:outline-4 focus-visible:-outline-offset-8 focus-visible:outline-current ${
      wide ? "lg:min-h-[27rem]" : "lg:min-h-[25rem]"
    }`}
  >
    <div className="relative z-10 flex items-start justify-between gap-4">
      <h3 className={`poster ${wide ? "text-6xl md:text-8xl" : "text-6xl md:text-7xl"}`}>
        {category.label}
      </h3>
      <ArrowRight
        className="mt-1 h-8 w-8 shrink-0 transition-transform duration-300 group-hover:translate-x-1.5"
        aria-hidden="true"
      />
    </div>
    <p className="relative z-10 mt-3 max-w-[24ch] text-lg leading-snug">{category.description}</p>
    <img
      src={category.tile.image}
      alt={category.tile.name}
      loading="lazy"
      className={`plate mt-auto self-end transition-transform duration-500 ease-out group-hover:-translate-x-3 ${
        wide ? "w-[88%] max-w-[34rem]" : "w-[92%] max-w-[26rem]"
      } -mr-[14%] pt-6`}
    />
  </Link>
);

export default CategoryCard;
