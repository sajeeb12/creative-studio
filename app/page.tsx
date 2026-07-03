import Footer from "./ui/core/footer";
import Hero from "./ui/home/hero";
import BrandCard from "./ui/home/brand-card";
import Nav from "./ui/core/nav";
import { FEATURED_WORKS, INSIGHTS, PERSONS, SERVICES } from "./utils/app.const";
import FeatureCard from "./ui/home/feature-card";
import Stepper from "./ui/home/stepper";
import Summary from "./ui/home/summary";
import SuccessCard from "./ui/home/success-card";
import InsightCard from "./ui/home/insigh-card";
import PersonCard from "./ui/home/person-card";

export default function Home() {
  return(
    <>
      <div className="bg-white">
        <Nav/>
        <div className="px-16">
          <Hero/>
        </div>
        <div className="w-full   bg-[#F9f9f9] p-16">
          <div className="mt-16 mb-24">
            <p className = "font-bold text-5xl text-[#141B2B] mb-6">Integrated Creative Solutions</p>
            <p className = "text-[#464555] text-xl font-normal max-w-2xl leading-8 mb-16">
              We offer a holistic approach to digital transformation, ensuring every
              touchpoint reflects your brand's core values.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {SERVICES.map((service,index) => (
                <BrandCard key = {index} service = {service}/>
              ))}
            </div>
          </div>

          <div>
            <p className="font-bold text-5xl text-[#141B2B] mb-6">Featured Work</p>
            <div className="flex items-center justify-between">
              <p className="text-[#464555] text-xl font-normal max-w-2xl leading-8 mb-16">
                Explore a selection of our recent projects across diverse industries.
              </p>
              <a href="#" className="inline-flex items-center text-sm font-semibold
               text-[#3525CD] hover:text-[#24189E] hover:underline hover:underline-offset-4 transition duration-200 gap-2 cursor-pointer">
                View All Projects
                <img src="images/violet-arrow.svg" alt="Arrow" />
              </a>
            </div>
            
          </div>
          <div className="mb-16">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-16">
              {FEATURED_WORKS.map((feature,index) => (
                <div key = {index} className={index === 1 ? 'lg:mt-16' : ''}>
                  <FeatureCard  feature = {feature}/>
                </div>
              ))}
            </div>
          </div>
          <div className="mb-16">
            <Stepper/>
          </div>
          <div >
            <Summary/>
          </div>
          <div>
            <SuccessCard/>
          </div>
          <div className="">
            <p className = "text-center font-bold text-5xl text-[#141B2B] mb-6">
              The Minds Behind the Work</p>
            <p className="text-center text-[#464555] text-xl font-normal  leading-8">
              A collective of thinkers, designers, and engineers dedicated to your vision.
            </p>
            <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-16 mt-16">
              {PERSONS.map((person, index) => (
                <PersonCard key={index} person={person} />
              ))}
            </div>
          </div>
        </div>
        <div className="py-16 my-8 bg-white px-16">
            <div className="flex items-center justify-between">
              <p className ="text-5xl font-bold text-[#141B2B]">Latest Insights</p>
              <p className="text-[#3525CD] hover:text-[#24189E] text-sm font-semibold cursor-pointer">
                Browse Journal</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-16 mt-16">
              {INSIGHTS.map((insight, index) => (
                <InsightCard key={index} insight={insight} />
              ))}
            </div>
            
        </div>
        <div className="bg-[#F9f9f9] py-16 px-16 flex items-center justify-center">
              <div className="max-w-4xl bg-[#E1E8FD] rounded-4xl p-24 flex flex-col items-center">
                <p className="font-extrabold text-7xl leading-20 text-[#141B2B] text-center mb-6">
                  Ready to Start Your Project
                </p>
                <p className="text-center text-xl leading-8 font-normal text-[#464555] mb-16">
                    Let's collaborate to build something extraordinary. 
                    Our team is ready to turn your vision into digital reality.
                </p>
                <button className="text-[#FFD2BD] rounded-md text-sm font-semibold text-center
                 px-24 py-4 bg-[#A04500] cursor-pointer">
                  Get in touch
                </button>
            </div>
        </div>
        <div>
          <Footer/>
        </div>
        
      </div>
      
    </>
  )
}
