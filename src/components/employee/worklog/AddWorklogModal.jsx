// Purpose

// Popup form to create a new worklog.
// Fields
// Task
// Description
// Hours
// Actions
// Cancel
// Save Worklog



import {useState} from "react";

export default function AddWorklogModal({close,setLogs}){

  const [form,setForm] = useState({
    task:"",
    description:"",
    hours:0
  });

  const submit = ()=>{

    const newLog = {
      id:Date.now(),
      date:new Date().toDateString(),
      project:"FinTech Core",
      module:form.task,
      description:form.description,
      hours:Number(form.hours),
      status:"Pending",
      managerComment:""
    }

    setLogs(prev=>[newLog,...prev]);

    close();

  }

  return(

    <div className="fixed inset-0 bg-black/30 flex items-center justify-center p-4">

      <div className="bg-white p-6 rounded-xl w-full max-w-md space-y-4">

        <h2 className="text-lg font-semibold">
          Add Daily Worklog
        </h2>

        <input
          placeholder="Task"
          className="w-full border p-2 rounded"
          onChange={(e)=>setForm({...form,task:e.target.value})}
        />

        <textarea
          placeholder="Description"
          className="w-full border p-2 rounded"
          onChange={(e)=>setForm({...form,description:e.target.value})}
        />

        <input
          type="number"
          placeholder="Hours"
          className="w-full border p-2 rounded"
          onChange={(e)=>setForm({...form,hours:e.target.value})}
        />

        <div className="flex justify-end gap-3">

          <button
            onClick={close}
            className="px-4 py-2 bg-gray-200 rounded"
          >
            Cancel
          </button>

          <button
            onClick={submit}
            className="px-4 py-2 bg-teal-500 text-white rounded"
          >
            Save Worklog
          </button>

        </div>

      </div>

    </div>

  )

}