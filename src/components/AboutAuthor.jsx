import React from "react";
import { FiMail } from 'react-icons/fi';
import { FaStar } from "react-icons/fa";
import { FiArrowRight } from "react-icons/fi";
import { FaBookOpen } from "react-icons/fa";
import { FaBook, FaAward, FaUsers, } from "react-icons/fa";

const AboutAuthor = () => {
  return (
    <section className="py-20 bg-white">

      <div className="container mx-auto px-4">

        <div className="text-center mb-16">

          <h2 className="text-4xl font-bold text-slate-900 mb-4">
            Meet the Author
          </h2>

          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Discover the mind behind the story and explore a rich literary journey spanning decades.
          </p>

        </div>


        {/* Image */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left Side */}
          <div className="flex justify-center">

            <div className="relative">

              <div className="w-80 h-80 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full flex items-center justify-center">

                <div className="w-72 h-72 bg-slate-300 rounded-full flex items-center justify-center">

                  <img src="/Images/author.jpg" alt="ella uko" className="w-70 h-70 rounded-full flex items-center justify-center"/>

                  {/* <FaUsers className="FaUsers text-slate-500" /> */}

                </div>

              </div>

              <div className="absolute -bottom-4 -right-4 bg-blue-600 text-white p-4 rounded-full">
                <FaAward className="FaAward" />
              </div>

            </div>

          </div>

          {/* Right Side */}
          <div>

            <h3 className="text-3xl font-bold text-slate-900 mb-6">
              Ella Uko
            </h3>

            <p className="text-lg text-slate-600 mb-6 leading-relaxed">
              Ella Uko is a Nigerian writer, creator, and entrepreneur with a passion for exploring human relationships through honest, thought-provoking storytelling. She blends personal reflection with deep social observation, crafting works that resonate with both the heart and mind. The Four Women is her debut book, inspired by real-life conversations, lived experiences, and a desire to help people understand the dynamics that shape love and self-worth
            </p>

            {/* Grids */}
            <div className="grid sm:grid-cols-2 gap-6 mb-8">

              {/* Books Published */}
              <div className="flex items-center">

                <FaBook className="FaBook w-6 h-6 text-blue-600 mr-3" />

                <div>
                  <p className="font-semibold text-slate-900">
                    Debut
                  </p>

                  <p className="text-sm text-slate-600">
                    Book
                  </p>
                </div>

              </div>

              {/* Literary Awards */}
              <div className="flex items-center">

                <FaAward className="FaAward w-6 h-6 text-blue-600 mr-3" />

                <div>

                  <p className="font-semibold text-slate-900">
                    1 Literary Award
                  </p>

                  <p className="text-sm text-slate-600">
                    Including a degree in Economics, with additional certifications in digital skills.
                  </p>

                </div>

              </div>

              {/* Readers */}
              <div className="flex items-center">

                <FaUsers className="FaUsers w-6 h-6 text-blue-600 mr-3" />

                <div>

                  <p className="font-semibold text-slate-900">
                    Over 1M+
                  </p>

                  <p className="text-sm text-slate-600">
                    Confirmed attendance
                  </p>

                </div>

              </div>

              {/* Speaking Engagements */}
              <div className="flex items-center">

                <FiMail className="w-6 h-6 text-blue-600 mr-3" />

                <div>

                  <p className="font-semibold text-slate-900">
                    Speaking Engagements
                  </p>

                  <p className="text-sm text-slate-600">
                    Online community building
                  </p>

                </div>

              </div>

            </div>

            {/* Full Biography */}
            <button className="bg-slate-900 hover:bg-slate-800 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-300">
              View Full Biography
            </button>

          </div>

        </div>




        {/* BOOKS */}
        <div className='mt-20'>

          <h3 className='text-3xl font-bold text-slate-900 mb-12 text-center'>
            Previous Books
          </h3>

          <div className='grid md:grid-cols-3 gap-8'>

            {/* First Grid */}
            <div className='bg-slate-50 p-6 rounded-lg hover:shadow-lg transition-shadow duration-300'>

              <div className='w-full h-48 bg-slate-300 rounded-lg mb-4 flex items-center justify-center'>
                <FaBookOpen className='FaBookOpen text-slate-500' />
              </div>

              <h4 className='text-xl font-semibold text-slate-900 mb-2'>
                Previous Book 1
              </h4>

              <p className='text-slate-600 mb-4'>
                A compelling story that captivated readers and critics alike, establishing the author's reputation in contemporary literature.
              </p>

              <div className='flex items-center justify-between'>

                <span className='text-sm text-slate-500'>
                  Published 2021
                </span>

                <div className='flex items-center'>

                  <FaStar className='FaStar text-yellow-400 fill-current' />
                  <FaStar className='FaStar text-yellow-400 fill-current' />
                  <FaStar className='FaStar text-yellow-400 fill-current' />
                  <FaStar className='FaStar text-yellow-400 fill-current' />
                  <FaStar className='FaStar text-yellow-400 fill-current' />

                </div>

              </div>

            </div>
            {/* End of First Grid */}

            {/* Second Grid */}
            <div className='bg-slate-50 p-6 rounded-lg hover:shadow-lg transition-shadow duration-300'>

              <div className='w-full h-48 bg-slate-300 rounded-lg mb-4 flex items-center justify-center'>
                <FaBookOpen className='FaBookOpen text-slate-500' />
              </div>

              <h4 className='text-xl font-semibold text-slate-900 mb-2'>
                Previous Book 2
              </h4>

              <p className='text-slate-600 mb-4'>
                A compelling story that captivated readers and critics alike, establishing the author's reputation in contemporary literature.
              </p>

              <div className='flex items-center justify-between'>

                <span className='text-sm text-slate-500'>
                  Published 2022
                </span>

                <div className='flex items-center'>

                  <FaStar className='FaStar text-yellow-400 fill-current' />
                  <FaStar className='FaStar text-yellow-400 fill-current' />
                  <FaStar className='FaStar text-yellow-400 fill-current' />
                  <FaStar className='FaStar text-yellow-400 fill-current' />
                  <FaStar className='FaStar text-yellow-400 fill-current' />

                </div>

              </div>

            </div>
            {/* End of Second Grid */}

            {/* Third Grid */}
            <div className='bg-slate-50 p-6 rounded-lg hover:shadow-lg transition-shadow duration-300'>

              <div className='w-full h-48 bg-slate-300 rounded-lg mb-4 flex items-center justify-center'>
                <FaBookOpen className='FaBookOpen text-slate-500' />
              </div>

              <h4 className='text-xl font-semibold text-slate-900 mb-2'>
                Previous Book 3
              </h4>

              <p className='text-slate-600 mb-4'>
                A compelling story that captivated readers and critics alike, establishing the author's reputation in contemporary literature.
              </p>

              <div className='flex items-center justify-between'>

                <span className='text-sm text-slate-500'>
                  Published 2023
                </span>

                <div className='flex items-center'>

                  <FaStar className='FaStar text-yellow-400 fill-current' />
                  <FaStar className='FaStar text-yellow-400 fill-current' />
                  <FaStar className='FaStar text-yellow-400 fill-current' />
                  <FaStar className='FaStar text-yellow-400 fill-current' />
                  <FaStar className='FaStar text-yellow-400 fill-current' />

                </div>

              </div>

            </div>
            {/* End of Third Grid */}

          </div>

        </div>

      </div>

    </section>
  );
};

export default AboutAuthor;