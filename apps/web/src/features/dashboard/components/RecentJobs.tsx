const jobs = [
  {
    id: 1,
    title: "AC Repair",
    company: "ABC Industries",
    status: "Pending",
  },
  {
    id: 2,
    title: "Generator Maintenance",
    company: "XYZ Factory",
    status: "In Progress",
  },
  {
    id: 3,
    title: "Internet Installation",
    company: "Tech Solutions",
    status: "Completed",
  },
];

export default function RecentJobs() {
  return (
    <div className="rounded-xl border bg-white p-6 shadow-sm">
      <h2 className="mb-4 text-xl font-semibold">
        Recent Jobs
      </h2>

      <table className="w-full">
        <thead>
          <tr className="border-b text-left">
            <th className="pb-3">Job</th>
            <th className="pb-3">Company</th>
            <th className="pb-3">Status</th>
          </tr>
        </thead>

        <tbody>
          {jobs.map((job) => (
            <tr
              key={job.id}
              className="border-b last:border-0"
            >
              <td className="py-4">{job.title}</td>

              <td>{job.company}</td>

              <td>{job.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}