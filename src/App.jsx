import React from "react";
import JobOpeningCard from "./Components/JobOpeningCard/JobOpeningCard";

const App = () => {
  const jobs = [
    {
      id: 1,
      companyName: "Slack",
      roleTitle: "Senior UI Designer",
      salaryMin: 3500,
      salaryMax: 5500,
      salaryCurrency: "$",
      labels: ["Full Time", "Remote", "US Based"],
      postedLabel: "POSTED 2 DAY AGO",
    },
    {
      id: 2,
      companyName: "Slack",
      roleTitle: "Lead Product Designer",
      salaryMin: 3500,
      salaryMax: 5500,
      salaryCurrency: "$",
      labels: ["Full Time", "Remote"],
      postedLabel: "POSTED 3 DAY AGO",
    },
    {
      id: 3,
      companyName: "Framer",
      roleTitle: "Senior UX Designer",
      salaryMin: 3500,
      salaryMax: 5500,
      salaryCurrency: "$",
      labels: ["Full Time", "Remote"],
      postedLabel: "POSTED 7 DAY AGO",
    },
    {
      id: 4,
      companyName: "Loom",
      roleTitle: "Product Designer",
      salaryMin: 3000,
      salaryMax: 3500,
      salaryCurrency: "$",
      labels: ["Full Time", "US Based"],
      postedLabel: "POSTED YESTERDAY",
    },
    {
      id: 5,
      companyName: "Hopin",
      roleTitle: "Lead Designer",
      salaryMin: 4500,
      salaryMax: 5500,
      salaryCurrency: "$",
      labels: ["Project Based", "Remote"],
      postedLabel: "POSTED 3 DAY AGO",
    },
  ];

  const lightColors = [
  "#FFADAD",  
  "#FFD6A5",    
  "#FDFFB6",  
  "#CAFFBF",  
  "#9BF6FF"   
];


  return (
    <main className="w-full h-screen bg-[url(https://i.pinimg.com/736x/62/a8/22/62a82211488a50597d516af6165b1600.jpg)] bg-cover flex flex-wrap gap-[1rem] p-[1rem] justify-start">
      {jobs.map((elem) => (
        <JobOpeningCard
          key={jobs.id}
          companyName={elem.companyName}
          roleTitle={elem.roleTitle}
          salaryMin={elem.salaryMin}
          salaryMax={elem.salaryMax}
          lables={elem.labels[0]}
          posetedLabel={elem.postedLabel}
        />
      ))}
    </main>
  );
};

export default App;
