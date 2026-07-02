export default function Nav(){
    return (
        <>
            <div className="flex items-center justify-between px-16 py-8 bg-[#F9F9FF] shadow-sm">
                <h1 className="text-[#141B2B] text-3xl leading-10 font-bold">Creative Studio</h1>
                <ul className="flex items-center gap-8 font-semibold">
                    <li className="text-sm text-[#464555]  hover:text-[#3525CD] hover:underline hover:underline-offset-4 cursor-pointer">Serivces</li>
                    <li className="text-sm text-[#464555] hover:text-[#3525CD] hover:underline cursor-pointer hover:underline-offset-4">Portfolio</li>
                    <li className="text-sm text-[#464555] hover:text-[#3525CD] hover:underline cursor-pointer hover:underline-offset-4">About</li>
                    <li className="text-sm text-[#464555] hover:text-[#3525CD] hover:underline cursor-pointer hover:underline-offset-4">Insights</li>
                </ul>
                <button className="cursor-pointer px-6 py-2.5 font-semibold text-sm text-white bg-[#3525CD] hover:bg-[#281ba3] transition-colors duration-200 rounded-md">
    Get in Touch
</button>
            </div>
        </>
    )
}