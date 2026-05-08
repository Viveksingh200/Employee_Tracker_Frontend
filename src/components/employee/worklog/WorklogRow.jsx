// edit button rule 
// 1) after 5:30 pm edit button is disabled
// 2)PM approved--> edit disabled
// 3)PM rejected--> edit button disabled
// 4)pending--> edit button visible only till 5:30PM


import { canEditWorklog } from "./worklogUtils";

export default function WorklogRow({ log, setSelected }) {

  const editable = canEditWorklog(log.status);

  const statusColor = {
    Pending: "bg-yellow-100 text-yellow-700",
    Approved: "bg-green-100 text-green-700",
    Rejected: "bg-red-100 text-red-700"
  };

  return (
    <tr className="border-t">

      <td className="p-4">{log.date}</td>
      <td>{log.project}</td>
      <td>{log.module}</td>

      <td className="max-w-[250px] truncate">
        {log.description}
      </td>

      <td>{log.hours}h</td>

      <td>
        <span className={`px-2 py-1 rounded-full text-xs ${statusColor[log.status]}`}>
          {log.status}
        </span>
      </td>

      <td className="flex gap-3">

        {editable && (
          <button className="text-blue-500">
            ✏
          </button>
        )}

        <button
          onClick={() => setSelected(log)}
          className="text-gray-600"
        >
          👁
        </button>

      </td>

    </tr>
  );
}