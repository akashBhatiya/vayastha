import Details from "./Details";
import Order from "./Order";

// The 3D jar holds its place beside the copy: it opens while the details are read and is
// closed again by the time the order form arrives.
export default function JarRun() {
  return (
    <section data-jar-run data-tone="light" data-ground="ghee" className="lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
      <div className="jar-stage">
        <div data-stage="jar" data-pose="detail" className="jar-detail" aria-hidden>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/jar/095.webp" alt="" className="stage-still" />
        </div>
      </div>
      <div className="relative z-20 px-5 pb-24 lg:py-40 lg:pr-[5vw] lg:pl-0">
        <Details />
        <Order />
      </div>
    </section>
  );
}
