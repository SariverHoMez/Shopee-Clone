import React from 'react'
import { useState } from 'react';
import { dataItem } from '../../data/data';

function ProFile() {
    const { Profile } = dataItem
    const [active, setActive] = useState('all');

    const tabs = [
        { id: 'all', label: 'All' },
        { id: 'pay', label: 'ที่ต้องชำระ' },
        { id: 'ship', label: 'ที่ต้องจัดส่ง' },
        { id: 'receive', label: 'ที่ต้องได้รับ' },
        { id: 'done', label: 'สำเร็จแล้ว' },
        { id: 'cancel', label: 'ยกเลิก' },
        { id: 'refund', label: 'คืนเงิน/คืนสินค้า' },
    ];
    return (

        <>
            <div className='w-[90%] sm:w-[80%] 2xl:w-[65%] mt-5 mx-auto flex flex-col xl:flex-row'>
                <div className='w-full xl:w-[18%] flex flex-col gap-10'>
                    <div className='flex gap-5 pt-4'>
                        <div className='overflow-hidden aspect-square w-13 h-13 border-1 border-gray-300 w-min rounded-full flex justify-center items-center'>
                            <img className='w-full h-full object-cover' src="https://upload.wikimedia.org/wikipedia/commons/thumb/0/0e/Glyphoglossus_molossus%2C_Blunt-headed_burrowing_frog_-_Mueang_Loei_District%2C_Loei_Province_%2847097003944%29.jpg/1200px-Glyphoglossus_molossus%2C_Blunt-headed_burrowing_frog_-_Mueang_Loei_District%2C_Loei_Province_%2847097003944%29.jpg" alt="" />

                        </div>
                        <div>
                            <h1 className='text-md font-medium'>chatnaret1</h1>
                            <p className='text-sm text-gray-500'>แก้ไขข้อมูลส่วนตัว</p>
                        </div>

                    </div>
                    <div className='grid grid-cols-2 sm:grid-cols-3 lg:flex lg:flex-row xl:flex-col mb-5 xl:mb-0 gap-3'>
                        {Profile.map((item, index) => (
                            <div key={index} className='flex gap-2'>
                                <img src={item.url} alt="" className='w-5 h-5 object-cover' />
                                <p className='text-sm'>{item.title}</p>
                            </div>
                        ))}
                    </div>

                </div>
                <div className='w-full xl:w-[87%] flex flex-col gap-3'>
                    <section>
                        <ul className='grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 bg-white shadow-sm'>
                            {tabs.map(tab => (
                                <li key={tab.id} className="flex-1 text-center">
                                    <button
                                        onClick={() => setActive(tab.id)}
                                        className={`w-full py-3 cursor-pointer transition-colors duration-200 ${active === tab.id
                                            ? 'border-b-2 border-orange-500 text-orange-500 font-medium'
                                            : 'border-b-2 border-transparent text-gray-700 hover:text-orange-500'
                                            }`}
                                    >
                                        {tab.label}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </section>
                    <div className='flex items-center gap-2 px-3 bg-[#eaeaea]'>
                        <svg viewBox="0 0 19 19" className="w-5 h-5 stroke-gray-400/70 fill-none"><g id="Search-New" stroke-width="1" fill="none" fill-rule="evenodd"><g id="my-purchase-copy-27" transform="translate(-399.000000, -221.000000)" stroke-width="2"><g id="Group-32" transform="translate(400.000000, 222.000000)"><circle id="Oval-27" cx="7" cy="7" r="7"></circle><path d="M12,12 L16.9799555,16.919354" id="Path-184" stroke-linecap="round" stroke-linejoin="round"></path></g></g></g></svg>
                        <input type="text" className='w-full p-3 outline-none placeholder-gray-500 text-sm' placeholder='คุณสามารถค้นหาโดยใช้ชื่อผู้ขาย หมายเลขคำสั่งซื้อหรือชื่อสินค้า' />

                    </div>
                    <div className='bg-white h-[40rem] flex flex-col gap-5 justify-center items-center'>
                        <img className='w-25' src="https://deo.shopeemobile.com/shopee/shopee-pcmall-live-sg/orderlist/4751043c866ed52f9661.png" alt="" />
                        <p className='text-md'>ยังไม่มีการสั่งซื้อ</p>
                    </div>
                </div>
            </div>
        </>
    )
}

export default ProFile