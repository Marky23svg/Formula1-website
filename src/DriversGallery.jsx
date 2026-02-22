import { useState, useEffect } from "react";
import Nor from "./assets/drivers/norris.png";
import Pia from "./assets/drivers/piastri.png";
import Rus from "./assets/drivers/russel.png";
import Ant from "./assets/drivers/antonelli.png";
import Ver from "./assets/drivers/verstappen.png";
import Had from "./assets/drivers/hadjar.png";
import Lec from "./assets/drivers/leclerc.png";
import Ham from "./assets/drivers/hamilton.png";
import Alb from "./assets/drivers/albon.png";
import Sai from "./assets/drivers/sainz.png";
import Law from "./assets/drivers/lawson.png";
import Lin from "./assets/drivers/lindblad.png";
import Alo from "./assets/drivers/alonso.png";
import Str from "./assets/drivers/stroll.png";
import Oco from "./assets/drivers/ocon.png";
import Bea from "./assets/drivers/bearman.png";
import Hul from "./assets/drivers/hulkenberg.png";
import Bor from "./assets/drivers/bortoleto.png";
import Per from "./assets/drivers/perez.png";
import Bot from "./assets/drivers/bottas.png";
import Gas from "./assets/drivers/gasly.png";
import Col from "./assets/drivers/colapinto.png";

const drivers = [Nor, Pia, Rus, Ant, Ver, Had, Lec, Ham, Alb, Sai, Law, Lin, Alo, Str, Oco, Bea, Hul, Bor, Per, Bot, Gas, Col];

export default function DriversGallery() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => 
        prevIndex === drivers.length - 1 ? 0 : prevIndex + 1
      );
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center gap-4 p-9">
      
      {/* Main Image */}
      <div className="relative w-82 h-78 sm:h-82 sm:w-82 rounded-xl shadow-2xl">
        <img
          src={drivers[currentIndex]}
          alt={`Team ${currentIndex + 1}`}
          className="w-82 h-82 sm:h-82 sm:w-82 rounded-2xl object-contain transition-opacity duration-1000"
        />
      </div>

      {/* Dots 
      <div className="flex gap-2 pb-3">
        {drivers.map((_, index) => (
          <div
            key={index}
            className={`rounded-full transition-all duration-300 ${
              index === currentIndex 
                ? 'w-6 h-2 bg-red-500' 
                : 'w-2 h-2 bg-gray-500'
            }`}
          />
        ))}
      </div>
      */}
    </div>
  );
}