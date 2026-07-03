interface ClientProps{
    imgSrc: string;
}

export default function Client({imgSrc}:ClientProps){
    return(
        <div className="h-8 flex items-center justify-center grayscale hover:grayscale-0 transition duration-200 cursor-pointer">
            <img src={`images/${imgSrc}`} alt="Google" className="h-full object-contain" />
        </div>
    )
}