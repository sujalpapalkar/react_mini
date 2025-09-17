import React from 'react'
import Card from './card'
import { useRef } from 'react';

const Foreground = () => {

    const ref=useRef(null);

const data = [
  {
    desc: "This is the important document and will be used in near future...",
    filesize: ".9mb",
    close: true,
    tag: { isOpen: true, tagTitle: "Download Now", tagcolor: "blue" }
  },
  {
    desc: "Project report for semester submission with references.",
    filesize: "1.2mb",
    close: false,
    tag: { isOpen: true, tagTitle: "View Report", tagcolor: "blue" }
  },
  {
    desc: "AI-powered blog application documentation file.",
    filesize: "2.5mb",
    close: true,
    tag: { isOpen: true, tagTitle: "Open File", tagcolor: "red" }
  },
  {
    desc: "Project management tool design files.",
    filesize: "3.1mb",
    close: false,
    tag: { isOpen: true, tagTitle: "Preview", tagcolor: "yellow" }
  },
  {
    desc: "Food ordering website final deliverables.",
    filesize: "4.7mb",
    close: true,
    tag: { isOpen: false, tagTitle: "Not Available", tagcolor: "gray" }
  },
  {
    desc: "Source code backup with dependencies included.",
    filesize: "6.3mb",
    close: false,
    tag: { isOpen: true, tagTitle: "Download Zip", tagcolor: "purple" }
  }
];

  return (
    <div ref={ref}className='fixed top-0 left-0 z-[3] w-full h-full flex gap-10 flex-wrap p-5'>
        {data.map((item,index)=>(
            <Card key={index} data={item} reference={ref}/>
        ))}
        
    </div>
  )
}

export default Foreground
