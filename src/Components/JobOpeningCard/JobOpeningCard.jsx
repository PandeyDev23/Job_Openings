import React from "react";

const JobOpeningCard = ({companyName,roleTitle,salaryMin,salaryMax,lables,posetedLabel }) => {
  return (
    <div className="JobOpeningCard w-[20rem] h-[15rem]   rounded-2x bg-yellow-200 p-[0.4rem] rounded-2xl flex items-center flex-col">
      <div className="topInfo w-full h-[70%]  rounded-2xl bg-white p-[1rem] flex gap-[1rem] flex-col shadow-md">
     <div className="logo flex gap-1.5">
           <img
          src="https://imgs.search.brave.com/bg8ofBVym4MNAHCfdifc06KG46bnC625np9T2ttjC0o/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWFn/ZXMuc2Vla2xvZ28u/Y29tL2xvZ28tcG5n/LzQwLzIvYW1hem9u/LWljb24tbG9nby1w/bmdfc2Vla2xvZ28t/NDA1MjU0LnBuZw"
          alt=""
          className="logo-img w-[10%]"
        />
        <h4 className="font-semibold">{companyName}</h4>
     </div>
        <div className="sal-info">
          <h4 className="font-bold">{roleTitle}</h4>
          <h5 className="text-gray-400">
            <span>${salaryMin}</span>-<span>{salaryMax}</span>
          </h5>
        </div>
        <div className="labels">
            <div className="lable border-1 w-fit p-0.5 text-[0.7rem] rounded-md">
                {lables}
            </div>
        </div>
      </div>
      <h4 className="text-gray-400 relative top-[1rem]">{posetedLabel}</h4>
    </div>
  );
};

export default JobOpeningCard;
