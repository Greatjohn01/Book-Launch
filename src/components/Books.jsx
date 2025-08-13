import React from 'react'
import { FiMail } from 'react-icons/fi';
import { FaStar } from "react-icons/fa";
import { FiArrowRight } from "react-icons/fi";
import { FaBookOpen } from "react-icons/fa";
import { FaBook, FaAward, FaUsers, } from "react-icons/fa";

const Books = () => {
  return (
    <div className='py-20 bg-white'>

      <div className='container mx-auto px-4'>

        <div className='text-center mb-16'>


          {/* Bookstore h1 and p tags */}
          <h2 className='text-4xl font-bold text-slate-900 mb-4'>
            Our Bookstore
          </h2>

          <p className='text-xl text-slate-600 max-w-2xl mx-auto'>
            Explore our collection of captivating stories and discover your next favorite read.
          </p>

        </div>

        {/* Group of Grids */}

        <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12'>

          {/* First Grid */}
          <div className='bg-slate-50 rounded-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 group'>

            <div className='relative'>

              <div className='w-full h-64 bg-gradient-to-br from-blue-600 to-purple-700 flex items-center justify-center'>

                <img src="/Images/book.jpg" alt="book" className='w-50 h-full flex items-center justify-center' />

                {/* <div className='w-3/4 h-5/6 bg-white/10 rounded flex items-center justify-center'>
                  <FaBookOpen className='FaBookOpen h-8 w-8 text-white' />
                </div> */}

              </div>

              <div className='absolute top-4 left-4 bg-green-600 text-white px-3 py-1 rounded-full text-sm font-semibold'>
                New Release
              </div>

              <div className='p-6'>

                <h3 className='text-xl font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors'>
                  The Four Women
                </h3>

                <p className='text-slate-600 mb-4'>
                  A relationship psychology and self-awareness
                </p>

                <div className='flex items-center mb-4'>

                  <div className='flex items-center mr-2'>
                    <FaStar className='FaStar text-yellow-400 fill-current' />
                    <FaStar className='FaStar text-yellow-400 fill-current' />
                    <FaStar className='FaStar text-yellow-400 fill-current' />
                    <FaStar className='FaStar text-yellow-400 fill-current' />
                    <FaStar className='FaStar text-gray-300' />
                  </div>

                  <span className='text-sm text-slate-600'>
                    (4.8)
                  </span>

                </div>

                <div className='flex items-center justify-between'>

                  <span className='text-2xl font-bold text-blue-600'>
                    $19.99
                  </span>

                  <button className='bg-slate-900 hover:bg-slate-800 text-white px-4 py-2 rounded-lg font-semibold transition-colors duration-300 flex items-center'>
                    Buy Now
                    <FiArrowRight className='FiArrowRight ml-2 w-4 h-4' />
                  </button>

                </div>

              </div>

            </div>

          </div>
          {/* End of First Grid */}

          {/* Second Grid */}
          <div className='bg-slate-50 rounded-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 group'>

            <div className='relative'>

              <div className='w-full h-64 bg-gradient-to-br from-blue-600 to-purple-700 flex items-center justify-center'>

                <div className='w-3/4 h-5/6 bg-white/10 rounded flex items-center justify-center'>
                  <FaBookOpen className='FaBookOpen h-8 w-8 text-white' />
                </div>

              </div>

              <div className='absolute top-4 left-4 bg-orange-600 text-white px-3 py-1 rounded-full text-sm font-semibold'>
                Coming Soon
              </div>

              <div className='p-6'>

                <h3 className='text-xl font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors'>
                  God and a Million Dollars
                </h3>

                <p className='text-slate-600 mb-4'>
                  A christian journey into faith, purpose and financial stewardship.
                </p>

                <div className='flex items-center mb-4'>

                  {/* <div className='flex items-center mr-2'>
                    <FaStar className='FaStar text-yellow-400 fill-current' />
                    <FaStar className='FaStar text-yellow-400 fill-current' />
                    <FaStar className='FaStar text-yellow-400 fill-current' />
                    <FaStar className='FaStar text-yellow-400 fill-current' />
                    <FaStar className='FaStar text-gray-300' />
                  </div>

                  <span className='text-sm text-slate-600'>
                    (4.8)
                  </span> */}

                </div>

                <div className='flex items-center justify-between'>

                  <span className='text-2xl font-bold text-blue-600'>
                    $22.99
                  </span>

                  <button className='bg-slate-900 hover:bg-slate-800 text-white px-4 py-2 rounded-lg font-semibold transition-colors duration-300 flex items-center'>
                    Notify Me
                    <FiArrowRight className='FiArrowRight ml-2 w-4 h-4' />
                  </button>

                </div>

              </div>

            </div>

          </div>
          {/* End of Second Grid */}

          {/* Third Grid */}
          <div className='bg-slate-50 rounded-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 group'>

            <div className='relative'>

              <div className='w-full h-64 bg-gradient-to-br from-blue-600 to-purple-700 flex items-center justify-center'>

                <div className='w-3/4 h-5/6 bg-white/10 rounded flex items-center justify-center'>
                  <FaBookOpen className='FaBookOpen h-8 w-8 text-white' />
                </div>

              </div>

              <div className='absolute top-4 left-4 bg-orange-600 text-white px-3 py-1 rounded-full text-sm font-semibold'>
                Pre Order
              </div>

              <div className='p-6'>

                <h3 className='text-xl font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors'>
                  Whispers in the World
                </h3>

                <p className='text-slate-600 mb-4'>
                  A collection of short stories exploring human connection.
                </p>

                <div className='flex items-center mb-4'>

                  {/* <div className='flex items-center mr-2'>
                    <FaStar className='FaStar text-yellow-400 fill-current' />
                    <FaStar className='FaStar text-yellow-400 fill-current' />
                    <FaStar className='FaStar text-yellow-400 fill-current' />
                    <FaStar className='FaStar text-yellow-400 fill-current' />
                    <FaStar className='FaStar text-gray-300' />
                  </div>

                  <span className='text-sm text-slate-600'>
                    (4.8)
                  </span> */}

                </div>

                <div className='flex items-center justify-between'>

                  <span className='text-2xl font-bold text-blue-600'>
                    $18.99
                  </span>

                  <button className='bg-slate-900 hover:bg-slate-800 text-white px-4 py-2 rounded-lg font-semibold transition-colors duration-300 flex items-center'>
                    Pre Order
                    <FiArrowRight className='FiArrowRight ml-2 w-4 h-4' />
                  </button>

                </div>

              </div>

            </div>

          </div>

          {/* More Books Coming Soon */}
          <div>

            <div className='bg-gradient-to-r from-blue-50 to-purple-50 p-8 rounded-lg text-center justify-center'>

              <h3 className='text-2xl font-bold text-slate-900 mb-4'>
                More Books Coming Soon
              </h3>

              <p className='text-slate-600 mb-6 max-w-2xl mx-auto'>
                Stay tuned for more captivating stories and literary adventures. Subscribe to our newsletter to be the first to know about new releases, exclusive content, and special offers.
              </p>

              <div className='flex flex-col sm:flex-row gap-4 justify-center'>

                <input type="text" placeholder='Enter your email adress' className='px-4 py-3 rounded-lg border border-slate-300 focus:border-blue-600 focus:outline-none flex-1 max-w-sm' />

                <button className='bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors duration-300'>
                  Subscribe
                </button>

              </div>

            </div>
          </div>
          {/* End of More Books */}

        </div>

      </div>

    </div>
  )
}

export default Books
