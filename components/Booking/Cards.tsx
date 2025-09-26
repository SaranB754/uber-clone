"use client"
import CardsList from '@/data/CardsList'
import React, { useState } from 'react'

export const Cards = () => {
     const [activeIndex,setActiveIndex]=useState<any>();
  return (
    <div>
        <h2 className='text-[14px] font-medium'>Payment Method</h2>
        <div className='grid grid-cols-5 mt-2 pl-2'>
            {CardsList.map((item,index)=>(
                <div key={index} className={`w-[50px] border-[1px] flex items-center justify-center rounded-md border-amber-50 cursor-pointer hover:scale-110 transition-all hover:border-yellow-400 ${activeIndex==index ? 'border-yellow-400 border-[2px]':"border-gray-300"}`} 
                onClick={()=>setActiveIndex(index)}>
                    <img src={item.image}
                    alt={item.name}
                    width={30}
                    height={50}
                    />
                </div>
            ))}
        </div>
    </div>
  )
}
