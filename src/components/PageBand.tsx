import type { ReactNode } from "react";

interface PageBandProps {
  title: string;
  hindi?: string;
  children?: ReactNode;
  surface: string;
  image?: string;
  imageAlt?: string;
}

/** Coloured title band at the top of every inner page */
const PageBand = ({ title, hindi, children, surface, image, imageAlt = "" }: PageBandProps) => (
  <div className={`${surface} relative overflow-hidden`}>
    <div className="container relative flex flex-col justify-center py-10 md:min-h-[21rem] md:py-14">
      <div className="relative z-10 md:max-w-[58%]">
        <h1 className="poster text-[clamp(3.75rem,9vw,8.5rem)]">{title}</h1>
        {hindi && (
          <p lang="hi" className="poster-hindi mt-3 text-3xl md:text-4xl">
            {hindi}
          </p>
        )}
        {children && <div className="mt-4 max-w-[42ch] text-xl leading-snug">{children}</div>}
      </div>
      {image && (
        <img
          src={image}
          alt={imageAlt}
          className="plate mt-8 w-full max-w-lg self-end md:absolute md:right-[-3%] md:top-1/2 md:mt-0 md:w-[46%] md:max-w-none md:-translate-y-1/2"
        />
      )}
    </div>
  </div>
);

export default PageBand;
