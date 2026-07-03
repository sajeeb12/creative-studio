import { CLIENTS_IMG } from "../../utils/app.const";
import Client from "./client";

export default function Hero(){
    return(
        <>
            <div className="bg-white h-164 flex gap-10">
                <div className="h-full flex flex-col justify-center gap-6">
                    <p className="text-[#0F0069] text-xs  px-4 py-1.5 rounded-full bg-[#E2DFFF] max-w-fit flex items-center gap-2">
                        <img src="images/Container.svg" alt="" />
                        <span>PIONEERING DIGITAL SOLUTIONS</span>
                    </p>
                    <div>
                        <img src="images/hero-text.svg" alt="" />
                    </div>
                    <div>
                        <p className="text-xl text-[#464555] font-normal max-w-136 leading-8">
                            We bridge the gap between human imagination and technological capability to build brands that define the future.
                        </p>
                    </div>
                    <div className="my-2 flex items-center gap-6">
                        <button className="px-16 py-4 text-sm text-white bg-[#3525CD] rounded-md font-semibold hover:bg-[#281ba3] transition-colors duration-200 cursor-pointer">
                            Start Project
                        </button>
                        <button className="px-16 py-4 text-sm border border-[#777587] bg-white text-[#141B2B] rounded-md font-semibold hover:bg-gray-100 hover:border-[#141B2B] transition-colors duration-200 cursor-pointer">
        Our Work
    </button>
                    </div>
                </div>
                <div className="h-159 flex-1 my-10 bg-[#3525CD]/5 rounded-xl">
                </div>
            </div>
            <div className="w-full mx-auto mt-16 mb-24 px-4 max-w-7xl">
                {/* Section Header */}
                <div className="text-center mb-10">
                    <p className="font-semibold text-sm text-[#777587] tracking-[2.25px] uppercase">
                        Trusted BY GLOBAL INNOVATORS
                    </p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center justify-items-center opacity-60 hover:opacity-80 transition-opacity duration-300">
                    {CLIENTS_IMG.map((imgSrc, index) => (
                        <Client key={index} imgSrc={imgSrc}/>
                    ))}
                </div>
            </div>

            
        </>
    )
}