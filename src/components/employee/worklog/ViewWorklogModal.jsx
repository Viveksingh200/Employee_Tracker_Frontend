// Shows complete details of a worklog.


export default function ViewWorklogModal({log,close}){

  return(

    <div className="fixed inset-0 bg-black/30 flex items-center justify-center p-4">

      <div className="bg-white p-6 rounded-xl w-full max-w-md space-y-3">

        <h2 className="text-lg font-semibold">
          Worklog Details
        </h2>

        <p><b>Date:</b> {log.date}</p>
        <p><b>Project:</b> {log.project}</p>
        <p><b>Module:</b> {log.module}</p>
        <p><b>Description:</b> {log.description}</p>
        <p><b>Hours:</b> {log.hours}</p>
        <p><b>Status:</b> {log.status}</p>

        {log.managerComment && (
          <div className="bg-red-50 p-3 rounded">
            <b>Manager Comment:</b>
            <p>{log.managerComment}</p>
          </div>
        )}

        <button
          onClick={close}
          className="mt-3 px-4 py-2 bg-gray-200 rounded"
        >
          Close
        </button>

      </div>

    </div>

  )

}