import { useState, useEffect } from "react";
import Softtires from "./assets/tires/soft-tires.png";
import Mediumtires from "./assets/tires/medium-tires.png";
import Hardtires from "./assets/tires/hard-tires.png";
import Intertires from "./assets/tires/inter-tires.png";
import Wettires from "./assets/tires/wet-tires.png";


const tires = [Softtires, Mediumtires, Hardtires, Intertires, Wettires];

export default function TiresGallery() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => 
        prevIndex === tires.length - 1 ? 0 : prevIndex + 1
      );
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center gap-4">
      
      {/* Main Image */}
      <div className="relative w-50 h-50 rounded-xl shadow-2xl">
        <img
          src={tires[currentIndex]}
          alt={`Team ${currentIndex + 1}`}
          className="w-50 h-50 rounded-xl object-contain transition-opacity duration-1000"
        />
      </div>

      {/* Dots */}
      <div className="flex gap-2 pb-3">
        {tires.map((_, index) => (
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
    </div>
  );
}