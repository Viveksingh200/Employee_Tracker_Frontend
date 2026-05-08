import WorklogRow from "./WorklogRow";

export default function WorklogTable({logs,setSelected}){

  return(

    <div className="bg-white rounded-xl shadow-sm overflow-x-auto">

      <table className="min-w-full text-sm">

        <thead className="bg-gray-50 text-left">

          <tr>
            <th className="p-4">Date</th>
            <th>Project</th>
            <th>Module</th>
            <th>Description</th>
            <th>Hours</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>

        </thead>

        <tbody>

          {logs.map(log=>(
            <WorklogRow
              key={log.id}
              log={log}
              setSelected={setSelected}
            />
          ))}

        </tbody>

      </table>

    </div>

  )

}