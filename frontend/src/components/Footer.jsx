import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <div className=' bg-[#F0f0f0] px-4 sm:px-[5vw] md:px-[7vw] lg:px-[5vw] py-6 z-10 '>
      <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr_1fr] gap-14 lg:text-left md:text-left sm:text-left text-center text-sm '>

        <div>
          {/*<img className='mb-5 w-32' src={assets.logo} alt="" />*/}

          <p className='w-full poppins-bold text-3xl py-4 text-gray-600'>Little <span className='text-[#85D375]'>Outfits</span></p>
          <p className='w-full md:w-2/3 text-gray-600'>No 123/C<br/> This Street ,<br/>Malwana<br/>Sri Lanka</p>
        </div>

        <div className='lg:py-6'>
          <p className='text-xl font-medium mb-5 '>THE OUTLET</p>
          <ul className='flex flex-col gap-1 text-gray-600'>
            <li>Home</li>
            <li>About us</li>
            <li>Delivery</li>
            <li>Privacy policy</li>
          </ul>
        </div>

        <div className='lg:py-6'>
          <p className='text-xl font-medium mb-5'>CONTACT US</p>
          <ul className='flex flex-col gap-1 text-gray-600'>
            <li>+1-212-456-7890</li>
            <li>Contact@foreveryou.com</li>
          </ul>
        </div>

        <div className='lg:py-6'>
          <p className='text-xl font-medium mb-5 '>THE OUTLET</p>
          <ul className='flex flex-col gap-1 text-gray-600'>
            <li>Home</li>
            <li>About us</li>
            <li>Delivery</li>
            <li>Privacy policy</li>
          </ul>
        </div>
        
      </div>
      <p className='py-5 text-sm '>LittleOutfits@2025 All Right Reserved.</p>
    </div>
  )
}

export default Footer
