import React from "react";

const SlideItem = ({ data }) => {
  const { desc, img, position, companyLogo, name } = data;
  return (
    <div>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        // width="76"
        // height="57"
        viewBox="0 0 76 57"
        fill="none"
        className= "-mb-[15px] w-16 md:w-18 lg:w-20 xl:w-22 h-16 md:h-18 lg:h-20 xl:h-22"
      >
        <path
          d="M21.5357 2.30916L21.5498 2.3008L21.5635 2.29197C22.972 1.3891 24.18 1 25.2088 1C26.2108 1 27.1452 1.36844 28.0397 2.18758C28.9589 3.02938 29.1662 3.70603 29.0834 4.25751C28.9901 4.87819 28.4851 5.69558 27.2016 6.68012L27.1931 6.68658L27.1849 6.69321C24.6906 8.69184 22.3691 11.2143 20.2154 14.2469C18.0106 17.2012 16.5262 20.683 15.7469 24.6701C15.546 25.5794 15.6976 26.5164 16.4938 27.1589C17.1838 27.7156 18.1739 27.8826 19.2142 27.8826C22.3598 27.8826 25.2792 29.219 27.9948 32.0382L28.0126 32.0566L28.0313 32.0742C30.8523 34.7172 32.2392 37.8765 32.2392 41.6066C32.2392 45.4838 30.7774 48.8766 27.7866 51.8262C24.9712 54.6028 21.4594 56 17.1783 56C13.222 56 9.77288 54.618 6.78744 51.8176C3.75669 48.8256 1.99199 45.522 1.42676 41.8987C0.25498 34.3871 1.4939 27.0143 5.17441 19.7532C9.0108 12.3332 14.4607 6.52474 21.5357 2.30916ZM64.2965 2.30916L64.3105 2.3008L64.3243 2.29197C65.7328 1.3891 66.9408 1 67.9695 1C68.9716 1 69.9059 1.36844 70.8004 2.18758C71.7196 3.02938 71.927 3.70603 71.8441 4.25751C71.7509 4.87819 71.2458 5.69559 69.9623 6.68012L69.9539 6.68658L69.9456 6.69321C67.4514 8.69186 65.1298 11.2143 62.9762 14.247C60.7714 17.2013 59.287 20.683 58.5077 24.6701C58.3144 25.5441 58.4209 26.4706 59.1621 27.1285C59.8204 27.7128 60.7741 27.8826 61.7487 27.8826C65.0571 27.8826 68.0497 29.2291 70.7556 32.0382L70.7734 32.0566L70.7921 32.0742C73.6131 34.7172 75 37.8765 75 41.6066C75 45.4838 73.5382 48.8766 70.5474 51.8262C67.732 54.6028 64.2202 56 59.939 56C55.9828 56 52.5337 54.618 49.5482 51.8176C46.5175 48.8256 44.7528 45.5221 44.1875 41.8987C43.0157 34.3871 44.2547 27.0143 47.9352 19.7531C51.7716 12.3332 57.2215 6.52473 64.2965 2.30916Z"
          fill="white"
          stroke="white"
          stroke-width="2"
        />
      </svg>
      <div className="flex flex-col items-start flex-shrink-0 gap-[30px] px-[20px] sm:px-[25px] md:px-[30px] lg:px-[35px] xl:px-[40px] pt-[40px] pb-[30px]">
        <div className="flex gap-[16px] sm:gap-[25px] md:gap-[40px] lg:gap-[55px] xl:gap-[70px] justify-between items-center w-full">
          <p className="text-base min-[500px]:text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-[27px] not-italic font-normal inria-serif text-white">
            {desc}
          </p>
          <div className="w-[117px] md:w-[147px] xl:w-[177px] h-[170px] md:h-[200px] xl:h-[230px] flex-shrink-0 rounded-[14px] overflow-hidden relative">
            <img
              className="w-full h-full object-cover"
              src={img}
              alt="author"
              srcset=""
            />
            <div className="absolute bottom-[12px] left-[10px] z-10 bg-white p-[10px] rounded-[47px] cursor-pointer">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
              >
                <path
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  d="M12.8441 6.98916C13.5053 7.50081 13.5053 8.49912 12.8441 9.01077C10.8457 10.557 8.61422 11.7758 6.23319 12.6215L5.79821 12.7759C4.96603 13.0715 4.08702 12.5085 3.97436 11.6494C3.65959 9.24929 3.65959 6.75063 3.97436 4.35049C4.08702 3.49146 4.96603 2.92842 5.79821 3.22398L6.23319 3.37847C8.61422 4.22412 10.8457 5.44289 12.8441 6.98916ZM12.2321 8.21988C12.376 8.10856 12.376 7.89137 12.2321 7.78005C10.3175 6.29864 8.17967 5.13099 5.89851 4.3208L5.46353 4.16631C5.2469 4.08937 4.99794 4.23601 4.96587 4.48053C4.66242 6.79435 4.66242 9.20558 4.96587 11.5194C4.99794 11.7639 5.2469 11.9106 5.46353 11.8336L5.89851 11.6791C8.17967 10.8689 10.3175 9.70129 12.2321 8.21988Z"
                  fill="black"
                />
              </svg>
            </div>
          </div>
        </div>
        <div className="bg-[#E8DBEC] w-full h-[1px]"></div>
        <div className="flex  justify-between items-center w-full">
          <div className="flex items-center gap-[14px]">
            <div className="w-[40px] xl:w-[50px] h-[40px] xl:h-[50px] rounded-[30px] overflow-hidden ">
              <img
                className="w-full h-full object-cover"
                src={img}
                alt="author"
                srcset=""
              />
            </div>
            <div className="flex flex-col gap-[3px]">
              <p className="text-sm sm:text-base not-italic font-semibold text-white dm-sans">
                {name}
              </p>
              <p className="text-xs sm:text-sm not-italic font-normal leading-6 text-[#DDD]">
                {position}
              </p>
            </div>
          </div>
          <div className="companylogoarea w-[87px] h-[47.219px]">
            <img className="w-full h-full object-cover" src={companyLogo} alt="" srcset="" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SlideItem;
