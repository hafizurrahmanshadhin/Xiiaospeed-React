import React from "react";
import Button from "../components/common/Button";
import bg from "../assets/hero-banner.svg";
import designBg from "../assets/design.png";
import figureImg from "../assets/figure.png";
import project1 from "../assets/project-1.png";
import project2 from "../assets/project-2.png";
import project3 from "../assets/project-3.png";
import project4 from "../assets/project-4.png";
import project5 from "../assets/project-5.png";
import project6 from "../assets/project-6.png";
import footerBg from "../assets/footerBg.png"
import lgBg from "../assets/lgBg.png"
import Form from "../components/common/Form";
import CurvedImageSlider from "../components/common/CurvedImageSlider";
import ProjectCard from "../components/common/ProjectCard";
import { Select, Space } from 'antd';
import AboutDesignSection from "../components/AboutDesignSection";

const Experience = () => {
  const handleChange = (value) => {
    console.log(`selected ${value}`);
  };

    
      const projects = [
        {
          img: project1,
          date: "May - July 2017",
          title: "Grids & Alignment",
          category: "Mobile, UX, Vivid, Concept",
          desc: "Expedita laborum suscipit sequi et nobis voluptas fuga placeat. Omnis est ratione. Repellendus recusandae a.",
          bg: "#E5F1F6",
        },
    
        {
          img: project2,
          date: "May - July 2017",
          title: "Grids & Alignment",
          category: "Mobile, UX, Vivid, Concept",
          desc: "Expedita laborum suscipit sequi et nobis voluptas fuga placeat. Omnis est ratione. Repellendus recusandae a.",
          bg: "#F2EBEE",
        },
    
        {
          img: project3,
          date: "May - July 2017",
          title: "Grids & Alignment",
          category: "Mobile, UX, Vivid, Concept",
          desc: "Expedita laborum suscipit sequi et nobis voluptas fuga placeat. Omnis est ratione. Repellendus recusandae a.",
          bg: "#F2EBEE",
        },
    
        {
          img: project4,
          date: "May - July 2017",
          title: "Grids & Alignment",
          category: "Mobile, UX, Vivid, Concept",
          desc: "Expedita laborum suscipit sequi et nobis voluptas fuga placeat. Omnis est ratione. Repellendus recusandae a.",
          bg: "#E5F1F6",
        },
    
        {
          img: project5,
          date: "May - July 2017",
          title: "Grids & Alignment",
          category: "Mobile, UX, Vivid, Concept",
          desc: "Expedita laborum suscipit sequi et nobis voluptas fuga placeat. Omnis est ratione. Repellendus recusandae a.",
          bg: "#F2EBEE",
        },
    
        {
          img: project6,
          date: "May - July 2017",
          title: "Grids & Alignment",
          category: "Mobile, UX, Vivid, Concept",
          desc: "Expedita laborum suscipit sequi et nobis voluptas fuga placeat. Omnis est ratione. Repellendus recusandae a.",
          bg: "#F2EBEE",
        },
        {
          img: project5,
          date: "May - July 2017",
          title: "Grids & Alignment",
          category: "Mobile, UX, Vivid, Concept",
          desc: "Expedita laborum suscipit sequi et nobis voluptas fuga placeat. Omnis est ratione. Repellendus recusandae a.",
          bg: "#F2EBEE",
        },
    
        {
          img: project6,
          date: "May - July 2017",
          title: "Grids & Alignment",
          category: "Mobile, UX, Vivid, Concept",
          desc: "Expedita laborum suscipit sequi et nobis voluptas fuga placeat. Omnis est ratione. Repellendus recusandae a.",
          bg: "#F2EBEE",
        },
      ];
    
    
      
  return (
    <section className="common-page-body bg-white flex flex-col justify-center w-full">
    <div
      className="hero-section w-full h-screen bg-no-repeat bg-cover bg-bottom flex items-center"
      style={{ backgroundImage: `url(${bg})` }}
    >
      <div className="flex flex-col common-container w-full  items-center  gap-[60px]">
        <div className="w-full flex flex-col gap-[18px] text-center">
          <h1 className="text-white love-font text-[121px] font-normal leading-[120%] capitalize">
          Experience
          </h1>
          <p className="text-white inter text-[18px] font-medium leading-[164%] max-w-[973px] mx-auto mb-[22px]">
          Lorem ipsum dolor sit amet consectetur. Mauris at diam nascetur tempor sit maecenas donec eget dui. Fringilla ipsum donec lacus eu ipsum nisl facilisis aliquam in. Nulla mattis phasellus amet aenean nibh at facilisis. Elementum dolor lacus pretium aliquam.
          </p>
        </div>
        <div className=" w-full overflow-hidden">
        <CurvedImageSlider/>
        </div>
      </div>
    </div>

    {/* about design section start */}
    <AboutDesignSection/>
    {/* about design section end */}


    <div
  className="tools-section w-full min-h-[1200px] overflow-hidden bg-no-repeat"
  style={{
    backgroundImage: `url(${lgBg})`,
    backgroundSize: "100% auto", // Ensures full width & keeps top-bottom visible
    backgroundPosition: "top center", // Ensures top part is always visible
  }}
>
  <div className="common-container flex flex-col items-center h-full overflow-y-auto scrollbar-hide ">
    <div className="grid grid-cols-2 gap-x-6 gap-y-[50px] py-[150px]">
      {projects?.map((project, idx) => (
        <div key={idx} className="snap-start">
          <ProjectCard data={project} />
        </div>
      ))}
    </div>
  </div>
</div>






    {/* start work section start*/}
            {/* about design section start */}
            <div className="about-design-section py-[50px] sm:py-[70px] md:py-[90px] lg:py-[119px]">
      <div className="common-container">
        <div className="about-design-content-wrapper flex flex-col items-center  w-full gap-[67px]">
        <h1 className="text-[#000] love-font text-[100px] font-normal text-center">
        Have a project in mind? <br className="hidden lg:block" />
        Let’s get to work.
          </h1>
          <Button buttonText={"Start work "}/>
        </div>
      </div>
    </div>

    {/* start work section end */}

    {/* footer section start */}
    <div
      className="footer-section w-full h-screen bg-no-repeat bg-cover bg bg-bottom flex justify-center items-center "
      style={{ backgroundImage: `url(${footerBg})` }}
    >
      <div className="common-container flex flex-col justify-center items-center h-full">
        <div className="footer-conten-wrapper flex  justify-between gap-[92px] ">
          <div className="footer-left flex flex-col gap-[23px]">
            <h1 className="text-white inter text-[56.205px] font-medium leading-[67.447px]">加入Brix 和 4,000+ 位工程
            师一起探索全新工作方式</h1>
            <p className="text-[#C8C8C8] inter text-[21.077px] font-normal leading-[31.616px]">加入社区第一时间发现最新的硅谷工作机会，在社群里和全
            球的远程工作者交流学习</p>
          </div>
          <div className="footer-right ">
            <div className="footer-form-area w-full h-full" >
            <Form/>
            <Select
      defaultValue="lucy"
      style={{
        width: "100%",
      }}
      onChange={handleChange}
      className="bg-red-500 l"
      options={[
        {
          value: 'jack',
          label: 'Jack',
        },
        {
          value: 'lucy',
          label: 'Lucy',
        },
        {
          value: 'Yiminghe',
          label: 'yiminghe',
        },
        {
          value: 'disabled',
          label: 'Disabled',
          disabled: true,
        },
      ]}
    />
            </div>
          </div>
        </div>
      </div>


    </div>
    
    {/* footer section End */}
  </section>
  )
}

export default Experience