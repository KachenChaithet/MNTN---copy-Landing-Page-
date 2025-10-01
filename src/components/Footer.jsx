import Logo from '../assets/image/Logo.png'


const Footer = () => {
    return (
        <div className=' h-[280px] w-full bg-[#0B1D26] flex justify-around mt-[200px] items-start pb-100'>

            <div className="">
                <img src={Logo} alt="" className='w-[108px] h-[38px] ' />
                <p className='w-[303px] text-white mt-[24px]'>Get out there & discover your next slope, mountain & destination!</p>
                <p className='mt-[150px] text-white/80' >Copyright 2023 MNTN, Inc. Terms & Privacy</p>
            </div>

            <div className="flex gap-[212px] justify-center items-start">
                <ul className='text-white flex flex-col gap-[24px]'>
                    <li className='font-bold text-[#FBD784] text-[24px] '>More on The Blog</li>
                    <li>About MNTN</li>
                    <li>Contributors & Writers</li>
                    <li>Write For Us</li>
                    <li>Contact Us</li>
                    <li>Privacy Policy</li>
                </ul>
                <ul className='text-white flex flex-col gap-[24px]'>
                    <li className='font-bold text-[#FBD784] text-[24px]'>More on MNTN</li>
                    <li>The Team</li>
                    <li>Jobs</li>
                    <li>Press</li>
                </ul>
            </div>
        </div>
    )
}
export default Footer