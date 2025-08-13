import React from 'react';

const Navbar = () => {

  return (

    <header className='fixed top-0 w-full bg-white/95 backdrop-blur-sm border-b border-gray-200 z-50'>

      <div className='container mx-auto px-4 py-4'>

        <nav className="flex items-center justify-between">

          <div className="text-2xl font-bold text-slate-800">BookLaunch</div>

          <div className="hidden md:flex items-center space-x-8">

            <a className='text-slate-700 hover:text-blue-600 transition-colors'>Home</a>

            <a className='text-slate-700 hover:text-blue-600 transition-colors'>About Author</a>

            <a className='text-slate-700 hover:text-blue-600 transition-colors'>Books</a>

            <a className='text-slate-700 hover:text-blue-600 transition-colors'>Purchase</a>

            <a className='text-slate-700 hover:text-blue-600 transition-colors'>Contact</a>

          </div>

        </nav>

      </div>

    </header>
  );
};

export default Navbar;


