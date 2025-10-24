import React from 'react'
import One from '../../assets/One.webp'
import Two from '../../assets/Two.webp'
import Three from '../../assets/Three.webp'
import Four from '../../assets/Four.webp'
import { dataItem } from '../../data/data'

function HomePage() {
  const { MenuRecomment } = dataItem
  const { Category } = dataItem

  return (
    <>
        <div className='bg-white border-gray-300/50 border-b-1'>
          <div className='w-[80%] 2xl:w-[65%] mx-auto py-8'>
            <div className='flex flex-col sm:flex-row gap-1'>
              <div className='w-full sm:w-2/3'><img className='w-full h-full object-fit' src={One} alt="" /></div>
              <div className='w-full sm:w-1/3 flex flex-row sm:flex-col gap-1'>
                <div className=''><img className='w-full h-full object-fit' src={Two} alt="" /></div>
                <div className=''><img className='w-full h-full object-fit' src={Three} alt="" /></div>
              </div>
            </div>
            <div>
              <ul className='grid grid-cols-2 sm:grid-cols-4 gap-5 xl:gap-0 xl:grid-cols-8 mt-5'>
                {MenuRecomment.map((item, index) => (
                  <li key={index} className='flex flex-col gap-2 justify-center items-center hover:-translate-y-1 cursor-pointer'>
                    <img className='w-12' src={item.url} alt="" />
                    <p className='text-[12px]'>
                      {item.title}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <div className='py-5 '>
          <div className='w-[80%] 2xl:w-[65%] mx-auto'>
            <div><img className='w-full h-full' src={Four} alt="" /></div>
            <div className='bg-white mt-5'>
              <h1 className='p-5 text-gray-500'>หมวดหมู่</h1>
              <ul className='grid grid-cols-2 sm:grid-cols-5 xl:grid-cols-10'>
                {Category.map((item) => (
                  <li key={item.id} className='border-t-1 border-r-1 border-gray-200 flex flex-col justify-center items-center py-5 px-1 cursor-pointer hover:shadow-md transition duration-200'>
                    <img src={item.url} alt="" className='w-20' />
                    <p className='text-sm text-center text-gray-800'>
                      {item.title}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

    </>


  )
}

export default HomePage