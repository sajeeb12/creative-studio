'use client'
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Nav(){
    const pathname = usePathname();
    const baseStyles = "text-sm cursor-pointer";
    return (
        <>
            <div className="flex items-center justify-between px-16 py-8 bg-[#F9F9FF] shadow-md border border-gray-200">
                <Link href={'/'} className="text-[#141B2B] text-3xl leading-10 font-bold">Creative Studio</Link>
                <ul className="flex items-center gap-8 font-semibold">
                    <Link 
                        href='/' 
                        className={`${baseStyles} ${pathname === '/' ?
                             'text-[#3525CD] underline underline-offset-4' : 
                        'text-[#464555] hover:text-[#3525CD] hover:underline hover:underline-offset-4'}`
                        }
                        >
                        Services
                    </Link>
                    <Link 
                        href='/portfolio' 
                        className={`${baseStyles} ${pathname === '/portfolio' ?
                             'text-[#3525CD] underline underline-offset-4' : 
                        'text-[#464555] hover:text-[#3525CD] hover:underline hover:underline-offset-4'}`
                        }
                        >
                        Portfolio
                    </Link>
                    <Link 
                        href='/about' 
                        className={`${baseStyles} ${pathname === '/about' ?
                             'text-[#3525CD] underline underline-offset-4' : 
                        'text-[#464555] hover:text-[#3525CD] hover:underline hover:underline-offset-4'}`
                        }
                        >
                        About
                    </Link>
                    <Link 
                        href='/insight' 
                        className={`${baseStyles} ${pathname === '/insight' ?
                             'text-[#3525CD] underline underline-offset-4' : 
                        'text-[#464555] hover:text-[#3525CD] hover:underline hover:underline-offset-4'}`
                        }
                        >
                        Insights
                    </Link>
                </ul>
                <button className="cursor-pointer px-6 py-2.5 font-semibold text-sm text-white bg-[#3525CD] hover:bg-[#281ba3] transition-colors duration-200 rounded-md">
    Get in Touch
</button>
            </div>
        </>
    )
}