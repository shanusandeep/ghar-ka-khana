import type { ReactNode } from "react";

interface DishCardProps {
  name: string;
  price: string;
  note?: string;
  description?: string;
  specialNote?: string;
  image?: string;
  onImageClick?: () => void;
  onImageError?: (e: React.SyntheticEvent<HTMLImageElement>) => void;
  onOrder: () => void;
  adminAction?: ReactNode;
}

const SIZES = ["Plate", "Half tray", "Full tray"];

/** $3.5 reads as $3.50 */
const withCents = (price: string) => price.replace(/\$(\d+\.\d)(?!\d)/g, "$$$10");

/** "$12 / $60" + "Plate | Half tray" becomes labelled rows. Anything else is shown as written. */
const pairSizes = (price: string, note?: string) => {
  const prices = price.split(" / ");
  const notes = note ? note.split(" | ") : [];
  if (prices.length !== notes.length || !notes.every((n) => SIZES.includes(n))) return null;
  return notes.map((label, i) => ({ label, price: prices[i] }));
};

const DishCard = ({
  name, price, note, description, specialNote, image, onImageClick, onImageError, onOrder, adminAction,
}: DishCardProps) => {
  const sizes = pairSizes(price, note);
  const photo = image && (
    <img
      src={image}
      alt={name}
      loading="lazy"
      onError={onImageError}
      className="h-full w-full object-cover object-[50%_65%] transition-transform duration-500 ease-out group-hover:scale-105"
    />
  );

  return (
    <article className="group relative flex flex-col">
      {image && (
        <div className="aspect-[5/4] overflow-hidden rounded-lg bg-ink">
          {onImageClick ? (
            <button
              type="button"
              onClick={onImageClick}
              aria-label={`View ${name}`}
              className="block h-full w-full focus-visible:outline focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-haldi"
            >
              {photo}
            </button>
          ) : (
            photo
          )}
        </div>
      )}
      {adminAction}

      <div className="flex flex-1 flex-col pt-4">
        <h3 className="text-2xl font-bold leading-tight [font-stretch:87%]">{name}</h3>
        {description && <p className="mt-1.5 line-clamp-2 leading-snug text-ink/75">{description}</p>}
        {specialNote && <p className="mt-2 font-semibold leading-snug text-mirch">{specialNote}</p>}

        <div className="mb-4 mt-3">
          {sizes ? (
            <dl className="flex flex-wrap gap-x-6 gap-y-2">
              {sizes.map((s) => (
                <div key={s.label}>
                  <dt className="text-base leading-tight text-ink/70">{s.label}</dt>
                  <dd className="text-xl font-bold leading-tight tabular-nums">{withCents(s.price)}</dd>
                </div>
              ))}
            </dl>
          ) : (
            <>
              <p className="text-xl font-bold leading-tight tabular-nums">{withCents(price)}</p>
              {note && <p className="mt-0.5 text-base text-ink/70">{note.split(" | ").join(", ")}</p>}
            </>
          )}
        </div>

        <button onClick={onOrder} aria-label={`Order ${name} on WhatsApp`} className="btn btn-ink mt-auto w-full">
          Order
        </button>
      </div>
    </article>
  );
};

export default DishCard;
