import { Person } from "@/app/interfaces/studio.model"

interface PersonCardProps{
    person:Person
}
export default function PersonCard({person} : PersonCardProps){
    return(
        <div className="w-full">
            <img src={`images/${person.imgSrc}`} alt={person.name} className="w-full"/>
            <p className="text-[#141B2B] text-3xl font-semibold mt-6 leading-10">{person.name}</p>
            <p className="text-[#3525CD] text-sm font-semibold">{person.title}</p>
        </div>
    )
}