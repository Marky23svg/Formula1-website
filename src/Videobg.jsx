import Vidbg from "./assets/Vidbg.mp4";

function Videobg() {
    return(
        <div className="w-full h-[100%] overflow-hidden relative">
            <video 
                autoPlay 
                loop 
                muted
                playsInline
                className="w-full h-full object-cover"
            >
                <source src={Vidbg} type="video/mp4" />
                
            </video>
            {/* Fix: Use relative positioning and proper height */}
            <div className="absolute top-0 left-0 w-full h-full bg-black/85"></div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center text-white z-10">
                <h1 className="text-2xl sm:text-5xl font-bold mb-4 ">THE PINNACLE OF MOTORSPORT</h1>
                
                {/*<button className="mt-8 bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-full font-semibold transition">
                    Explore Now
                </button>*/}
            </div>
        </div>
    );
}

export default Videobg;