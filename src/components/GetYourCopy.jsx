import React from 'react'
import { FiMail } from 'react-icons/fi';
import { LuCheck } from "react-icons/lu";
import { LuCreditCard } from "react-icons/lu";
import { FaDollarSign, FaStar } from "react-icons/fa";
import { FiArrowRight } from "react-icons/fi";
import { FaBookOpen } from "react-icons/fa";
import { FaBook, FaAward, FaUsers, } from "react-icons/fa";

import { Star, ShoppingCart, CreditCard, Minus, Plus } from "lucide-react";

const GetYourCopy = () => {
    return (
        <div className='py-20 bg-slate-50'>

            <div className='container mx-auto px-4'>

                <div className='text-center mb-16'>

                    <h2 className='text-4xl font-bold text-slate-900 mb-4'>Get Your Copy Today</h2>

                    <p className='text-xl text-slate-600 max-w-2xl mx-auto'>
                        Choose your preferred format and join thousands of readers who have already begun their journey.
                    </p>
                </div>

                {/* Left Side */}
                <div className='max-w-4xl mx-auto'>

                    <div className='grid lg:grid-cols-2 gap-12 items-start'>

                        <div>
                            <div className='bg-white p-8 rounded-lg shadow-lg'>

                                <div className='flex items-start gap-6 mb-8'>

                                    {/* The Book Cover */}
                                    <div className='w-32 h-40 bg-gradient-to-br from-blue-600 to-purple-700 rounded-lg flex-shrink-0'>

                                        <div className='w-full h-full bg-white/10 rounded-lg flex items-center justify-center'>

                                            <div className='text-white text-center'>

                                                <div className='text-sm font-bold'>The Four </div>

                                                <div className='text-xs'>Women</div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Book Title & Blurb */}
                                    <div>
                                        <h3 className='text-2xl font-bold text-slate-900 mb-2'>The Four Women</h3>

                                        <p className='text-slate-600 mb-4'> by Ella Uko</p>

                                        <div className='flex items-center mb-4'>
                                            <div className='flex items-center mr-4'>
                                                <FaStar className='lucide lucide-star text-yellow-400 fill-current' />
                                                <FaStar className='lucide lucide-star text-yellow-400 fill-current' />
                                                <FaStar className='lucide lucide-star text-yellow-400 fill-current' />
                                                <FaStar className='lucide lucide-star text-yellow-400 fill-current' />
                                                <FaStar className='lucide lucide-star text-yellow-400 fill-current' />
                                            </div>

                                            <span className='text-slate-600'>(241 reviews)</span>
                                        </div>

                                        <p className='text-slate-700'>
                                            A captivating 320-page novel that explores themes of self-discovery, resilience, and the power of human connection.
                                        </p>
                                    </div>

                                </div>

                                {/* Choose Format */}
                                <div className='mb-8'>

                                    <h4 className='text-lg font-semibold text-slate-900 mb-4'>Choose Format</h4>

                                    <div className='space-y-3'>

                                        {/* Paperback */}
                                        <label htmlFor="label" className='flex items-center p-4 border-2 rounded-lg cursor-pointer transition-colors border-blue-600 bg-blue-50'>

                                            <input type="radio" name='format' value='paperback' className='sr-only' />

                                            <div className='flex-1' >

                                                <div className='flex items-center justify-between mb-1'>
                                                    <span className='font-semibold text-slate-900'>Paperback</span>

                                                    <span className='text-lg font-bold text-blue-600'>$6</span>
                                                </div>

                                                <p className='text-sm text-slate-600'>Premium paper, perfect binding</p>
                                            </div>
                                            <LuCheck className='LuCheck w-5 h-5 text-blue-600 ml-3' />
                                        </label>
                                        {/* End of Paperback */}

                                        {/* Hardcover */}
                                        <label htmlFor="label" className='flex items-center p-4 border-2 rounded-lg cursor-pointer transition-colors border-slate-200 hover:border-slate-300'>

                                            <input type="radio" name='format' value='paperback' className='sr-only' />

                                            <div className='flex-1' >

                                                <div className='flex items-center justify-between mb-1'>
                                                    <span className='font-semibold text-slate-900'>Hardcover</span>

                                                    <span className='text-lg font-bold text-blue-600'>$6</span>
                                                </div>

                                                <p className='text-sm text-slate-600'>Dust jacket, premium materials</p>
                                            </div>
                                        </label>
                                        {/* End of Hardcover */}

                                        {/* eBook */}
                                        <label htmlFor="label" className='flex items-center p-4 border-2 rounded-lg cursor-pointer transition-colors border-slate-200 hover:border-slate-300'>

                                            <input type="radio" name='format' value='paperback' className='sr-only' />

                                            <div className='flex-1' >

                                                <div className='flex items-center justify-between mb-1'>
                                                    <span className='font-semibold text-slate-900'>eBook</span>

                                                    <span className='text-lg font-bold text-blue-600'>$6</span>
                                                </div>

                                                <p className='text-sm text-slate-600'>Instant download, all devices</p>
                                            </div>
                                        </label>
                                        {/* End of eBook */}

                                        {/* Audio Book */}
                                        <label htmlFor="label" className='flex items-center p-4 border-2 rounded-lg cursor-pointer transition-colors border-slate-200 hover:border-slate-300'>

                                            <input type="radio" name='format' value='paperback' className='sr-only' />

                                            <div className='flex-1' >

                                                <div className='flex items-center justify-between mb-1'>
                                                    <span className='font-semibold text-slate-900'>Audio book</span>

                                                    <span className='text-lg font-bold text-blue-600'>$6</span>
                                                </div>

                                                <p className='text-sm text-slate-600'>Professional narration, 8 hours</p>
                                            </div>
                                        </label>
                                        {/* End of Audio Book */}

                                    </div>
                                </div>

                                {/* Quantity */}
                                <div className='mb-8'>

                                    <label htmlFor="quantity" className='block text-lg font-semibold text-slate-900 mb-3'>Quantity</label>

                                    <div className='flex items-center gap-4'>

                                        <button className='w-10 h-10 border border-slate-300 rounded-lg flex items-center justify-center hover:bg-slate-50'>-</button>

                                        <span className='text-xl font-semibold text-slate-900 min-w-[3ch] text-center'>1</span>

                                        <button className='w-10 h-10 border border-slate-300 rounded-lg flex items-center justify-center hover:bg-slate-50'>+</button>
                                    </div>
                                </div>
                                {/* End of Choose Format */}

                            </div>

                        </div>

                        {/* Right Side */}
                        <div>
                            <div className='bg-white p-8 rounded-lg shadow-lg'>

                                <h4 className='text-2xl font-bold text-slate-900 mb-6'>Order Summary</h4>

                                <div className='space-y-4 mb-8'>

                                    <div className='flex justify-between text-slate-700'>
                                        <span>Paperback × 1</span>
                                        <span>$6</span>
                                    </div>

                                    <div className='flex justify-between text-slate-700'>
                                        <span>Shipping</span>
                                        <span>$6</span>
                                    </div>

                                    <div className='border-t pt-4'>

                                        <div className='flex justify-between text-xl font-bold text-slate-900'>
                                            <span>Total</span>
                                            <span>$6</span>
                                        </div>
                                    </div>
                                </div>

                                <div className='space-y-4'>

                                    <button className='w-full bg-blue-600 hover:bg-blue-700 text-white py-4 px-6 rounded-lg font-semibold text-lg transition-colors duration-300 flex items-center justify-center'>
                                        <LuCreditCard className='LuCreditCard w-5 h-5 mr-2' />
                                        Buy Now
                                    </button>

                                    <button className='w-full border-2 border-slate-300 hover:border-slate-400 text-slate-700 py-4 px-6 rounded-lg font-semibold text-lg transition-colors duration-300 flex items-center justify-center'>
                                        <ShoppingCart className='Shopping Cart w-5 h-5 mr-2' />
                                        Add to Cart
                                    </button>
                                </div>

                                <div className='mt-6 text-center'>
                                    <p className='text-sm text-slate-600 mb-2'>Secure payment powered by</p>

                                    <div className='flex justify-center items-center gap-4 text-slate-500'>
                                        <span>Stripe</span>
                                        <span>.</span>
                                        <span>Paypal</span>
                                        <span>.</span>
                                        <span>Paystack</span>
                                    </div>
                                </div>
                            </div>

                            <div className='bg-blue-50 p-6 rounded-lg mt-6'>

                                <h5>What's Included</h5>

                                <ul className='space-y-2 text-sm text-slate-700'>

                                    <li className='flex items-center'>
                                        <LuCheck className='LuCheck w-4 h-4 text-blue-600 mr-2' />
                                        Instant access (eBook) or fast shipping
                                    </li>

                                    <li className='flex items-center'>
                                        <LuCheck className='LuCheck w-4 h-4 text-blue-600 mr-2' />
                                        Bonus chapter exclusive to first edition
                                    </li>

                                    <li className='flex items-center'>
                                        <LuCheck className='LuCheck w-4 h-4 text-blue-600 mr-2' />
                                        Author's personal note and signature
                                    </li>

                                    <li className='flex items-center'>
                                        <LuCheck className='LuCheck w-4 h-4 text-blue-600 mr-2' />
                                        30-day money-back guarantee
                                    </li>
                                </ul>
                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    )
}

export default GetYourCopy

