import { FeaturedWork } from "@/app/interfaces/studio.model"

interface FeatureCardProps{
    feature : FeaturedWork
}
export default function FeatureCard({feature} : FeatureCardProps){
    return(
        <div className="w-full h-150  rounded-lg flex flex-col gap-8">
            <div className="w-full rounded-t-lg">
                <img src={`images/${feature.imgSrc}`} className="rounded-t-lg w-full"/>
            </div>
            <div className="px-6">
                <p className="text-xs font-medium text-[#3525CD] mb-1">{feature.type}</p>
                <p className="text-3xl font-semibold text-[#141B2B]">{feature.title}</p>
            </div>
        </div>
    )
}