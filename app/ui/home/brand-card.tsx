import { Service } from "@/app/interfaces/studio.model"

interface BrandCardProps{
    service : Service
}
export default function BrandCard({service} : BrandCardProps){
    return (
        <div className="w-full h-85  rounded-lg flex flex-col py-8 px-6 bg-white">
            <div className="mb-3.5">
                <img src={`images/${service.imgSrc}`} alt={service.title} />
            </div>
            <p className="text-[#141B2B] text-3xl font-semibold my-4">{service.title}</p>
            <p className="text-[#464555] text-sm font-normal mt-2 text-align max-w-50">
                {service.description}
            </p>
        </div>
    )
}