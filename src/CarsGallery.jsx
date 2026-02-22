import { useState, useEffect } from "react";
import Car1 from "./assets/cars/car1.png";
import Car2 from "./assets/cars/car2.png";
import Car3 from "./assets/cars/car3.png";
import Car4 from "./assets/cars/car4.png";
import Car5 from "./assets/cars/car5.png";
import Car6 from "./assets/cars/car6.png";
import Car7 from "./assets/cars/car7.png";
import Car8 from "./assets/cars/car8.png";
import Car9 from "./assets/cars/car9.png";
import Car10 from "./assets/cars/car10.png";
import Car11 from "./assets/cars/car11.png";



const cars = [Car1, Car2, Car3, Car4, Car5, Car6, Car7, Car8, Car9, Car10, Car11];

export default function CarsGallery() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => 
        prevIndex === cars.length - 1 ? 0 : prevIndex + 1
      );
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center gap-4">
      
      {/* Main Image */}
      <div className="relative w-100 h-30 sm:h-50 sm:w-170 rounded-xl shadow-2xl">
        <img
          src={cars[currentIndex]}
          alt={`Team ${currentIndex + 1}`}
          className="w-100 h-30 sm:h-50 sm:w-170 rounded-xl object-contain transition-opacity duration-1000"
        />
      </div>

      {/* Dots 
      <div className="flex gap-2 pb-3">
        {cars.map((_, index) => (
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