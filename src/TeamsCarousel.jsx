import Mcl from "./assets/mclaren.png";
import Rb from "./assets/redbull.png";
import Merc from "./assets/merc.png";
import Ferrari from "./assets/ferrari.png";
import Williams from "./assets/williams.png";
import Vcarb from "./assets/vcarb.png";
import Aston from "./assets/aston.png";
import Haas from "./assets/haas.png";
import Audi from "./assets/audi.png";
import Alpine from "./assets/alpine.png";
import Cadillac from "./assets/cadillac.png"



const logos = [Mcl, Rb, Merc, Ferrari, Williams, Vcarb, Aston, Haas, Audi, Alpine, Cadillac];

export default function TeamsCarousel() {
  return (
    <div className="carousel h-19 flex items-center">
      <div className="carousel-track gap-19">
        {[...logos, ...logos].map((logo, i) => (
          <img
            key={i}
            src={logo}
            alt=""
            className="h-20 w-20 object-contain rounded-lg shrink-0"
          />
        ))}
      </div>
    </div>
  );
}
