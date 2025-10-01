import rectangle from '../assets/image/Rectangle 2.1.png'
import img01 from '../assets/image/01.png'
import img02 from '../assets/image/02.png'
import { ArrowRight } from 'lucide-react';


const TitleOne = () => {
    return (<>
        {/* 01 */}
        <div className="w-full h-[720px] flex   bg-[#0B1D26]   z-10">
            <div className="absolute z-10 bg-[#0B1D26]/80 blur-lg top-[-250px] w-full h-[400px]" />
            <div className="absolute z-10 bg-[#0B1D26]/88 blur-xl top-[-160px] w-full h-[400px]" />

            <div className="relative z-40 flex justify-center left-40 top-[-full]">
                <img src={img01} alt="" className='w-[566px] h-[722px] absolute top-[-23%] right-[-110%] ' />

                <div className="">
                    <p className="text-[200px] absolute top-[-140px] left-[-106px] text-white/20 font-extrabold ">01</p>
                    <div className="flex flex-col gap-4">
                        <div className="text-[#FBD784] flex gap-[32px] items-center pl-4">
                            <img src={rectangle} alt="" className="w-[72px] h-[2px]" />
                            <p className="font-extrabold">GET STARTED</p>
                        </div>
                        <h1 className="text-[64px] font-semibold w-[555px]">What level of hiker are you?</h1>
                        <p className='font-bold w-[632px] text-white pl-4 '>
                            Determining what level of hiker you are can be an important tool when planning future hikes. This hiking level guide will help you plan hikes according to different hike ratings set by various websites like All Trails and Modern Hiker. What type of hiker are you – novice, moderate, advanced moderate, expert, or expert backpacker?
                        </p>
                        <button className='font-Gilroy text-[#FBD784] font-bold flex gap-[18px] pl-4'>
                            read more <ArrowRight />
                        </button>
                    </div>
                </div>

            </div>
        </div>

        {/* 02 */}
        <div className="w-full h-[720px] flex   bg-[#0B1D26]   mt-[200px] z-10">

            <div className="relative z-40 flex justify-center left-100">

                <div className="absolute right-[-1120px]">
                    <img src={img02} alt="" className='w-[566px] h-[722px] absolute top-[-40%] left-[-800px] ' />
                    <p className="text-[200px] absolute top-[-140px] left-[-106px] text-white/20 font-extrabold ">02</p>
                    <div className="flex flex-col gap-4">
                        <div className="text-[#FBD784] flex gap-[32px] items-center pl-4">
                            <img src={rectangle} alt="" className="w-[72px] h-[2px]" />
                            <p className="font-extrabold">GET STARTED</p>
                        </div>
                        <h1 className="text-[64px] font-semibold w-[555px] ">Picking the right Hiking Gear!</h1>
                        <p className='font-bold w-[632px] text-white pl-4 '>
                            Determining what level of hiker you are can be an important tool when planning future hikes. This hiking level guide will help you plan hikes according to different hike ratings set by various websites like All Trails and Modern Hiker. What type of hiker are you – novice, moderate, advanced moderate, expert, or expert backpacker?
                        </p>
                        <button className='font-Gilroy text-[#FBD784] font-bold flex gap-[18px] pl-4'>
                            read more <ArrowRight />
                        </button>
                    </div>
                </div>

            </div>
        </div>



        <div className="w-full h-[720px] flex   bg-[#0B1D26]  mt-[200px] z-10">

            <div className="relative z-40 flex justify-center left-40 top-[-full]">
                <img src={img01} alt="" className='w-[566px] h-[722px] absolute top-[-23%] right-[-110%] ' />

                <div className="">
                    <p className="text-[200px] absolute top-[-140px] left-[-106px] text-white/20 font-extrabold ">03</p>
                    <div className="flex flex-col gap-4">
                        <div className="text-[#FBD784] flex gap-[32px] items-center pl-4">
                            <img src={rectangle} alt="" className="w-[72px] h-[2px]" />
                            <p className="font-extrabold">Hiking Essentials</p>
                        </div>
                        <h1 className="text-[64px] font-semibold w-[555px]">What level of hiker are you?</h1>
                        <p className='font-bold w-[632px] text-white pl-4 '>
                            Determining what level of hiker you are can be an important tool when planning future hikes. This hiking level guide will help you plan hikes according to different hike ratings set by various websites like All Trails and Modern Hiker. What type of hiker are you – novice, moderate, advanced moderate, expert, or expert backpacker?
                        </p>
                        <button className='font-Gilroy text-[#FBD784] font-bold flex gap-[18px] pl-4'>
                            read more <ArrowRight />
                        </button>
                    </div>
                </div>

            </div>
        </div>





    </>

    )
}
export default TitleOne;
