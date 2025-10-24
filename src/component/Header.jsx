import React from 'react'
import { dataItem } from "../data/data"
import Trolley from '../assets/trolley.png'

function Header() {
    const { HeaderTag } = dataItem
    return (
        <>
            <nav className='sticky top-0 z-30 w-full bg-primary py-2'>

                <div className='w-[90%] 2xl:w-[65%] max-w-[1600px] mx-auto flex flex-col gap-5'>
                    <div className='hidden sm:flex justify-between'>
                        <div>
                            <ul className='flex'>
                                <li className='border-r-2 border-gray-200/50 pr-5 text-[13px] text-white'><a href="">Seller</a></li>
                                <li className='border-r-2 border-gray-200/50 px-5 text-[13px] text-white'><a href="">เปิดร้านค้า</a></li>
                                <li className='border-r-2 border-gray-200/50 px-5 text-[13px] text-white'><a href="">ดาวน์โหลด</a></li>
                                <li>
                                    <a href="" className='flex px-5 text-[13px] text-white'>
                                        <p>ติดตามเราบน..</p>
                                        ..
                                    </a>
                                </li>
                            </ul>
                        </div>
                        <div>
                            <ul className='flex gap-8'>
                                <li className='text-[13px] text-white'><a href="">การแจ้งเตือน</a></li>
                                <li className='text-[13px] text-white'><a href="">ช่วยเหลือ</a></li>
                                <li className='text-[13px] text-white'><a href="">ไทย</a></li>
                                <li className='text-[13px] text-white'>
                                    <a href="/profile" className='flex gap-2 items-center'>
                                        <div className='w-6 h-6 overflow-hidden rounded-full'>
                                            <img className='w-full h-full' src="https://upload.wikimedia.org/wikipedia/commons/thumb/0/0e/Glyphoglossus_molossus%2C_Blunt-headed_burrowing_frog_-_Mueang_Loei_District%2C_Loei_Province_%2847097003944%29.jpg/1200px-Glyphoglossus_molossus%2C_Blunt-headed_burrowing_frog_-_Mueang_Loei_District%2C_Loei_Province_%2847097003944%29.jpg" alt="" />
                                        </div>
                                        <p className='font-semibold'>
                                            chatnaret1
                                        </p>
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>

                    <div className="flex justify-center items-center">
                        <div className='w-[17.5%] hidden lg:flex justify-center items-center'>
                            <a href="/">
                                <div dangerouslySetInnerHTML={{ __html: dataItem.Logo.name }} />
                            </a>
                        </div>
                        <div className='w-[70%] flex flex-col justify-center items-center'>
                            <div className='w-full relative'>
                                <input type="text" placeholder='ค้นหาสินค้าและร้านค้า' className='px-2 w-full h-[2.5rem] bg-white text-gray-500 outline-none' />
                                <button className='absolute top-[50%] translate-y-[-50%] right-0 h-full w-[4rem] py-[3px] pr-[3px]'>
                                    <div className='h-full flex justify-center items-center bg-primary rounded-[2px]' dangerouslySetInnerHTML={{ __html: dataItem.btn.name }} />
                                </button>
                            </div>


                            <nav className='w-full hidden xl:flex mt-1'>
                                {HeaderTag.map((item, index) => (
                                    <ul key={index}>
                                        <li className='text-[12px] pr-4 text-white'>{item.title}</li>
                                    </ul>
                                ))}
                            </nav>

                        </div>
                        <div className='w-[17.5%] flex justify-center items-center'>
                            <img className='w-8' src={Trolley} alt="" />
                        </div>
                    </div>
                </div>
            </nav>

        </>

    )
}

export default Header