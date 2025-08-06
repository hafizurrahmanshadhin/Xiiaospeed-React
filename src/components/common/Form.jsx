import React from 'react';
import formBg from "../../assets/formBg.png"

const Form = () => {
  return (
    <div className=" p-[27px] sm:p-[37px]  max-w-[585px] w-full h-full bg-no-repeat bg-cover "
    style={{ backgroundImage: `url(${formBg})` }}>
      <h2 className="text-white text-lg font-bold mb-4">您的职业信息</h2>
      
      <form className="flex flex-col gap-[35.13px]">
        {/* first-row */}
        <div className="flex justify-between flex-col min-[420px]:flex-row w-full gap-[23.41px]">

            {/* Name */}
        <div className="flex flex-col w-full">
          <label className="text-white mb-1">姓名</label>
          <input 
            type="text" 
            placeholder="张伟" 
            className="w-full p-2 rounded bg-[#C4DFFA] text-gray-800 focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* WeChat ID */}
        <div className="flex flex-col w-full">
          <label className="text-white mb-1">微信 ID</label>
          <input 
            type="text" 
            placeholder="微信号（方便第一时间通知）" 
            className="w-full p-2 rounded bg-[#C4DFFA] text-gray-800 focus:ring-2 focus:ring-blue-500"
          />
        </div>
        </div>

        {/* Second-row */}
        <div className="flex justify-between flex-col min-[420px]:flex-row w-full gap-[23.41px]">

        {/* Position Selection */}
        <div className="flex flex-col w-full">
          <label className="text-white mb-1">职位</label>
          <select className="w-full p-2 rounded bg-[#C4DFFA] text-gray-800 focus:ring-2 focus:ring-blue-500">
            <option>请选择...</option>
            <option>前端工程师</option>
            <option>后端工程师</option>
            <option>产品经理</option>
          </select>
        </div>

        {/* Other Position */}
        <div className="flex flex-col w-full">
          <label className="text-white mb-1">或其他职位</label>
          <input 
            type="text" 
            placeholder="比如：前端工程师" 
            className="w-full p-2 rounded bg-[#C4DFFA] text-gray-800 focus:ring-2 focus:ring-blue-500"
          />
        </div>
        </div>
        
       



        {/* Bio */}
        <div className="flex flex-col">
          <label className="text-white mb-1">简介</label>
          <textarea 
            placeholder="简短的描述可以让我们的管理员更快了解你"
            className="w-full p-2 rounded bg-[#C4DFFA] text-gray-800 focus:ring-2 focus:ring-blue-500"
            rows="3"
          ></textarea>
        </div>

        {/* Submit Button */}
        <button className="w-full bg-white text-blue-700 font-bold py-3 rounded-lg border-4 border-black shadow-md hover:bg-gray-200">
          加入社区
        </button>
      </form>
    </div>
  )
}

export default Form