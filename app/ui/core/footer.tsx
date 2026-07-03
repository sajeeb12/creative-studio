export default function Footer(){
    return(
        <div className="bg-white px-16 py-24 flex justify-between">
            <div className="flex flex-col gap-6 max-w-66">
                <p className="text-3xl leading-10 font-bold text-[#141B2B]">CREATIVE STUDIO</p>
                <p className="leading-6 text-base font-normal text-[#464555]">
                    Elevating brands through high-precision design and visionary digital strategy.
                </p>
            </div>
            <div className="w-66">
                <p className="text-sm text-[#141B2B] font-semibold mb-8">
                    Expertise
                </p>
                <ul className="flex flex-col gap-4">
                    <li className="text-base font-normal text-[#464555]">Visual Identity</li>
                    <li className="text-base font-normal text-[#464555]">UX/UI Design</li>
                    <li className="text-base font-normal text-[#464555]">Web Development</li>
                    <li className="text-base font-normal text-[#464555]">Digital Marketing</li>
                </ul>
            </div>
            <div className="w-66">
                <p className="text-sm text-[#141B2B] font-semibold mb-8">
                    Company
                </p>
                <ul className="flex flex-col gap-4">
                    <li className="text-base font-normal text-[#464555]">Our Work</li>
                    <li className="text-base font-normal text-[#464555]">About Us</li>
                    <li className="text-base font-normal text-[#464555]">Journal</li>
                    <li className="text-base font-normal text-[#464555]">Contact</li>
                </ul>
            </div>
            <div className="w-66">
                <p className="text-sm text-[#141B2B] font-semibold mb-8">
                    Legal
                </p>
                <ul className="flex flex-col gap-4">
                    <li className="text-base font-normal text-[#464555]">Privacy Policy</li>
                    <li className="text-base font-normal text-[#464555]">Terms & Condition</li>
                </ul>
            </div>
        </div>
    )

}