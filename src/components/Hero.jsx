import Navbar from "./Navbar"
import HG from '../assets/image/HG.png'
import rectangle from '../assets/image/Rectangle 2.1.png'
import Follow from '../assets/image/Follow us.png'
import Instagram from '../assets/image/instagram.png'
import twitter from '../assets/image/twitter.png'
import Silder from '../assets/image/Slider.png'
import Mountain from '../assets/image/MG.png'
import VG from '../assets/image/VG.png'

const Hero = ({ scrollToSection1, scrollToSection2, scrollToSection3 }) => {
    

    return (
        <div className="relative h-[1800px] w-full">
            <img src={HG} alt="" className="absolute inset-0 w-full h-auto " />
            <img src={Mountain} alt="" className="absolute top-110 w-full h-auto object-contain z-10 contrast-100  brightness-70" />
            <img src={VG} alt="" className=" absolute top-240 w-full h-auto object-contain z-10 contrast-100  brightness-90" />

            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#0B1D26]/90 to-white/20 " />

            {/* Content */}
            <div className="relative z-20">
                <Navbar />
                <div className="flex justify-center items-center h-[500px] w-full p-8 ">
                    <div className="flex mx-auto justify-between items-center w-full ">
                        <div className="text-4xl font-bold flex flex-col items-center  gap-[24px] mt-10">
                            <img src={Follow} alt="" className="w-[18px] h-auto" />
                            <img src={Instagram} alt="" className="w-[24px] h-[24px]" />
                            <img src={twitter} alt="" className="w-[24px] h-[24px]" />
                        </div>
                        <div className="ml-20">
                            <div className="text-[#FBD784] flex gap-[32px] items-center">
                                <img src={rectangle} alt="" className="w-[72px] h-[2px]" />
                                <p className="font-extrabold">A HIKING GUIDE</p>
                            </div>
                            <h1 className="text-[88px] font-semibold text-white w-[950px]" >Be Prepared For The Mountains And Beyond!</h1>
                        </div>
                        <div className="flex gap-[32px] mt-10">
                            <ul className="text-end font-Gilroy font-bold text-white flex flex-col gap-[40px]">
                                <li className="cursor-pointer">Start</li>
                                <li className="cursor-pointer" onClick={scrollToSection1}>01</li>
                                <li className="cursor-pointer" onClick={scrollToSection2}>02</li>
                                <li className="cursor-pointer" onClick={scrollToSection3}>03</li>
                            </ul>
                            <img src={Silder} alt="" className="w-[3px] h-[240px]" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Hero
