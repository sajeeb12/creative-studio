import { Insight } from "@/app/interfaces/studio.model"


interface InsightCardProps {
    insight : Insight
}
export default function InsightCard(    {insight}:InsightCardProps){
    return(
        <div>
            <div className="mb-4">
                <img src={`images/${insight.imgSrc}`} alt={insight.title}/>
            </div>
            <div>
                <p className ="text-[#464555] text-xs font-medium">
                    {insight.date}
                </p>
                <p className="text-[#141B2B] text-2xl font-normal leading-9">
                    {insight.title}
                </p>
                <p className="text-[#464555] text-base font-normal leading-6">
                    {insight.description}
                </p>
            </div>
        </div>
    )
}