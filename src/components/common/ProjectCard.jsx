import React from 'react'

const ProjectCard = ({data}) => {
    const {date, title, category, desc,bg } = data


  return (
    <div className='rounded-[14px] bg-red-300 overflow-hidden transition-all duration-300 ease-in-out transform hover:scale-[1.03] hover:shadow-lg hover:brightness-105' style={{ background: bg }} >
        <div className="project-card-img-area h-[269px] overflow-hidden">
            <img className='h-full w-full object-cover' src={data.img} alt="carsApp" srcset="" />
        </div>
        <div className="project-card-content-wrapper p-[14px] flex flex-col gap-[8px] md:gap-[12px]">
            <p className='text-xs not-italic font-normal inter text-[#454D55]'>{date}</p>
            <div className="flex flex-col gap-[4px] md:gap-[6px]">
            <h1 className='text-2xl not-italic font-semibold inter text-[#000]'>{title}</h1>
            <h2 className='text-xs not-italic font-normal text-[#F2994A]'>{category}</h2>
            </div>
            <p className='text-sm not-italic font-normal leading-6 inter text-[#454D55]'>{desc}</p>
        </div>
    </div>
  )
}

export default ProjectCard