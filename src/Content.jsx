import mainbg from "./assets/f1bg2.jpg";
import Navbar from "./Navbar";
import TeamsCarousel from "./TeamsCarousel.jsx";
import DriversGallery from "./DriversGallery.jsx";
import CarsGallery from "./CarsGallery.jsx";
import TiresGallery from "./TiresGallery.jsx";
import RaceCountdown from "./RaceCountdown.jsx";
import AOS from 'aos';
import 'aos/dist/aos.css';
import { useEffect } from 'react';
import { useNavigate } from "react-router-dom";
import Videobg from "./Videobg.jsx";
import P1 from "./assets/standings/p1.png";
import P2 from "./assets/standings/p2.png";
import P3 from "./assets/standings/p3.png";
import Footer from "./Footer.jsx";


function Content() {
  
  useEffect(() => {
    AOS.init({
      duration: 1400,
      once: false,
      mirror: true,
      offset: 100,
      easing: 'ease-in-out',
    });
  }, []);

  return (
    <>
      <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50">
        <Navbar />
      </div>
      <div id="frontpage">

        <Videobg />

      </div>

      <div className="p-3 pt-20 sm:px-30 bg-black"
      id="home">
      

        <img src={mainbg} className="rounded-xl" />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 py-20">

          {/* Teams Card */}
          <div className="bg-black rounded-3xl border-8 border-red-950 
                hover:border-red-700
                hover:shadow-[0_0_30px_rgba(239,68,68,0.6)] 
                transition-all duration-300 ease-in-out
                min-h-[50px] sm:min-h-[50px] 
                col-span-1 sm:col-span-2 
                sm:pb-1 pb-5 cursor-pointer"
            data-aos="fade-right"
            data-aos-delay="0">
            <h1 className="text-gray-100 text-2xl font-bold px-8 p-5">Teams</h1>
            <div className="py-7">
              <TeamsCarousel />
            </div>
          </div>

          {/* Drivers Card - Full width on mobile, spans 1 on desktop with row span */}
          <div className="bg-black rounded-3xl border-8 border-red-950
              hover:border-red-700
                hover:shadow-[0_0_30px_rgba(239,68,68,0.6)] 
                transition-all duration-300 ease-in-out 
                        min-h-[50px] sm:min-h-[50px] 
                        col-span-1 sm:col-span-1 
                        row-span-1 sm:row-span-2
                        sm:pb-1 pb-5 cursor-pointer"
            data-aos="fade-left"
            data-aos-delay="0">
            


            <DriversGallery />
          </div>

          {/* Cars Card - Full width on mobile, spans 2 on desktop */}
          <div className="bg-black rounded-3xl border-8 border-red-950
              hover:border-red-700
                hover:shadow-[0_0_30px_rgba(239,68,68,0.6)] 
                transition-all duration-300 ease-in-out 
                        min-h-[50px] sm:min-h-[50px] 
                        col-span-1 sm:col-span-2 
                        sm:pb-1 pb-5 cursor-pointer"
            data-aos="fade-right"
            data-aos-delay="500">
            <h1 className="text-gray-100 text-2xl font-bold px-8 p-6"></h1>
            <RaceCountdown />
          </div>

          {/* White Cards - All full width on mobile, proper grid on desktop */}
          <div className="bg-black rounded-3xl border-8 border-red-950
              hover:border-red-700
                hover:shadow-[0_0_30px_rgba(239,68,68,0.6)] 
                transition-all duration-300 ease-in-out 
                        min-h-[50px] sm:min-h-[50px] 
                        col-span-1 sm:col-span-1 
                        sm:pb-1 pb-5 cursor-pointer"
            data-aos="fade-right"
            data-aos-delay="500">
            {/* Content for first white card */}
            <h1 className="text-gray-100 text-2xl font-bold px-8 p-3">Tires</h1>
            <TiresGallery />
          </div>

          <div className="bg-black rounded-3xl border-8 border-red-950
              hover:border-red-700
                hover:shadow-[0_0_30px_rgba(239,68,68,0.6)] 
                transition-all duration-300 ease-in-out 
                        min-h-[50px] sm:min-h-[50px] 
                        col-span-1 sm:col-span-2 
                        sm:pb-1 pb-5 cursor-pointer"
            data-aos="fade-left"
            data-aos-delay="500">
            {/* Content for second white card */}
            <h1 className="text-gray-100 text-2xl font-bold px-8 p-5">Cars</h1>
            <CarsGallery />
          </div>


        </div>
      </div>
      <div className="p-3 sm:px-30 bg-black"
      id="standings">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 py-20">
          <div className="bg-black rounded-3xl border-2 border
                        min-h-[50px] sm:min-h-[50px] 
                        col-span-1 sm:col-span-3 
                        sm:pb-1 pb-5">
            <h1 className="text-center text-gray-100 font-bold text-3xl pb-12">2025 DRIVERS STANDING</h1>

            <div className="flex flex-wrap sm:flex-nowrap justify-center items-end gap-4 mx-0 sm:mx-8 my-4">


              <div className="h-56 w-90 sm:h-56 sm:w-89
                border border-gray-950 rounded-xl overflow-hidden bg-gray-900 cursor-pointer"
                data-aos="fade-up"
                data-aos-delay="500">
                <img src={P2} className="w-full h-full object-cover" />
              </div>

              <div className="h-61 w-90 sm:h-61 sm:w-89 
                border border-gray-950 rounded-xl overflow-hidden bg-gray-900 cursor-pointer"
                data-aos="fade-up"
                data-aos-delay="500">
                <img src={P1} className="w-full h-full object-cover" />
              </div>

              <div className="h-52 w-90 sm:h-52 sm:w-89 
                border border-gray-950 rounded-xl overflow-hidden bg-gray-900 cursor-pointer"
                data-aos="fade-up"
                data-aos-delay="500">
                <img src={P3} className="w-full h-full object-cover" />
              </div>
            </div>
          </div>

          <div className="bg-black rounded-3xl border
                        min-h-[50px] sm:min-h-[50px] 
                        col-span-1 sm:col-span-1 
                        sm:pb-1 pb-5">


          </div>
        </div>
        <Footer />
      </div>
      
    </>
  );
}

export default Content;