import { SUCCESS_STORIES } from "@/app/utils/app.const";


export default function SuccessCard(){
    return(
        <div className="">
            <p className="my-16 text-5xl font-bold text-[#141B2B] text-center">Voices of Success</p>
            <div className ="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-16 mb-16">
                {SUCCESS_STORIES.map((story, index) => (
                    <div key={index} className = "border border-[#C7C4D8]/30 p-12 rounded-lg">
                        <img src="images/comma.svg" alt="Comma" className="h-5 w-5"/>
                        <p className="text-xl font-normal text-[#141B2B] mt-6 leading-8 italic">
                            "{story.quote}"
                        </p>
                        <div className="mt-6 flex items-center gap-4">
                            <img src={`images/${story.imgSrc}`} alt={story.name} className="h-12 w-12 rounded-xl"/>
                            <p>
                                <span className="font-semibold text-[#141B2B] text-sm">{story.name}</span> <br/>
                                <span className="text-[#464555] text-xs font-medium">{story.title}</span>
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}