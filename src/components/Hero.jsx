import React from 'react';
import { FaStar } from 'react-icons/fa';
import { FaArrowRight } from 'react-icons/fa';

const Hero = () => {

    return (

        <section className="pt-20 pb-16 bg-gradient-to-br from-slate-50 to-blue-50">

            <div className="container mx-auto px-4">

                <div className="flex flex-col lg:flex-row items-center gap-12">

                    {/* Left Side */}
                    <div className='flex-1 text-center lg:text-left'>

                        <div className='inline-flex items-center bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium mb-6'>
                            <FaStar className="Fastar w-4 h-4 mr-2 fill-current" />
                            New Release Available Now
                        </div>

                        <h1 className="text-4xl md:text-6xl font-bold text-slate-900 mb-6 leading-tight">
                            The Four <br />
                            <span className="block text-blue-600">Women</span>
                        </h1>

                        <p className="text-xl text-slate-600 mb-8 leading-relaxed max-w-2xl">
                            A captivating tale of adventure, discovery, and personal transformation that will take you on an unforgettable journey through landscapes both external and internal.
                        </p>

                        <div className='flex flex-col sm:flex-row gap-4 justify-center lg:justify-start'>

                            <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center group">
                                Buy Now - $19.99
                                <FaArrowRight className="FaArrowRight ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </button>

                            <button className='border-2 border-slate-300 hover:border-slate-400 text-slate-700 px-8 py-4 rounded-lg font-semibold transition-all duration-300'>
                                Read Sample
                            </button>

                        </div>

                    </div>

                    {/* Right Side */}
                    <div className='flex-1 flex justify-center'>

                        <div className='relative'>

                            <div className='w-80 h-96 bg-gradient-to-br from-blue-600 to-purple-700 rounded-lg shadow-2xl transform rotate-3 hover:rotate-6 transition-transform duration-300'>

                                {/* <div className='absolute inset-4 bg-white rounded flex flex-col items-center justify-center p-6'> */}

                                    <img src="/Images/book.jpg" alt="book" className='inset-4 w-full h-95 rounded-lg flex flex-col items-center justify-center p-6' />

                                    {/* <div className='text-center'>

                                        <h3 className='text-2xl font-bold text-slate-800 mb-2'>
                                            The Journey
                                        </h3>

                                        <p className='text-slate-600 mb-4'>
                                            Begins Here
                                        </p>

                                        <div className='w-16 h-0.5 bg-blue-600 mx-auto mb-4'></div>

                                        <p className='text-sm text-slate-500'>
                                            A Novel
                                        </p>

                                    </div> */}

                                {/* </div> */}

                            </div>

                            <div className='absolute -bottom-4 -left-4 w-full h-full bg-slate-200 rounded-lg -z-10'></div>

                        </div>

                    </div>

                </div>

            </div>

        </section>
    );
};

export default Hero;
