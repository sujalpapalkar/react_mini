import React from 'react'
import { ImFilesEmpty } from "react-icons/im";
import { FaDownload } from "react-icons/fa6";
import { IoMdClose } from "react-icons/io";
import {motion} from "framer-motion";

const card = ({data,reference}) => {
  return (

        <motion.div drag dragConstraints={reference
        }className='relative flex-shrink-0 w-60 h-80 rounded-[50px] bg-sky-100 text-black px-5 py-10 overflow-hidden'>
            <ImFilesEmpty/>
            <p className='text-xs mt-5 font-semibold'>{data.desc}</p>
            <div className='footer absolute bottom-0 bg-sky-100 w-full  left-0'>
                <div className='flex items-center justify-between mb-5 py-3 px-8 '>
                    <h5 className='bg-zinc-100 rounded-full w-9 h-7 flex items-center justify-center '>{data.filesize}</h5>
                    <span className='w-7 h-7 bg-zinc-900 rounded-full flex items-center justify-center '>
                        {data.close ? <IoMdClose color="white"/> :  <FaDownload size="0.7em" color='white'/>}
                      
                    </span>
                    
                    
                </div>
                {
                    data.tag.isOpen && (
                        <div className={`tag w-full py-4 ${data.tag.tagcolor==="blue" ? "bg-green-700" :"bg-sky-800"} flex items-center justify-center`}>
                                <h3 className='text-sm font-semibold'>{data.tag.tagTitle}</h3>
                        </div>
                    )
                }
                
            </div>


        </motion.div>
            
   
  )
}

export default card
