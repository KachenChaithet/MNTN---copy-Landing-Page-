import Logo from '../assets/image/Logo.png'
import Account from '../assets/image/Account.png'

const Navbar = () => {
    return (
        <div className=' flex  justify-between p-10 z-40 relative'>
            <img src={Logo} alt="Logo" className='w-[108px] h-[24px]' />
            <ul className='font-Gilroy text-white flex gap-[39px] '>
                <li className='hover:font-bold cursor-pointer'>Equipment</li>
                <li className='hover:font-bold cursor-pointer'>About us</li>
                <li className='hover:font-bold cursor-pointer'>Blog</li>
            </ul>
            <div className="flex gap-[8px]">
                <img src={Account} alt="" className='w-[24px] h-[24px]'/>
                <p className='text-white font-bold'>Account</p>
            </div>
        </div>
    )
}
export default Navbar