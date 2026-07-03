import { SUMMARY_POINTS } from "@/app/utils/app.const";


export default function Summary(){
    return(
        <div className=" py-16 bg-[#3525CD]">
            <div className="w-full flex items-center justify-center">
                {SUMMARY_POINTS.map((point,index) => (
                    <div key = {index} className="flex-1 flex flex-col items-center justify-center px-8">
                        <p className="text-white font-bold text-5xl mb-2">{point.value}</p>
                        <p className="text-white text-sm font-semibold">{point.label}</p>
                    </div>
                ))}
            </div>
            
        </div>
    )
}