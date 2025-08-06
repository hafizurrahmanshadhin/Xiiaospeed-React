import img from "../assets/project-icon.png";

const Jobs = () => {

  return (
    <div className="w-full h-screen">
      {allJobs?.map((job) => (
        <div key={job?.id}>{job.label}</div>
      ))}
    </div>
  );
};

export default Jobs;
