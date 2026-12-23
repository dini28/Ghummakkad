import Ornament from "./Ornament";
import PalaceFrame from "./PalaceFrame";

/** A centred page title over a framed town photo. Children, such as the search bar, overlap the bottom of the frame. */
export default function PhotoHero({ title, text, photo, photoClassName, children }) {
  return (
    <section className="page-width relative z-10 flex flex-col items-center pt-10 text-center lg:pt-12">
      <h1 className="type-display max-w-[900px] text-maroon">{title}</h1>
      <div className="mt-4">
        <Ornament />
      </div>
      {text && <p className="type-large mt-4 max-w-[700px] text-text-muted">{text}</p>}
      <PalaceFrame photo={photo} photoClassName={photoClassName} className="mt-6 h-60 md:h-85" />
      {children && <div className="relative -mt-12 w-full max-w-[1080px] px-3 text-left md:px-6 desk:px-0">{children}</div>}
    </section>
  );
}
