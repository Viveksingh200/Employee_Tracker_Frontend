// Cards displayed

// Hours This Week
// Pending Approval
// Approved Hours
// Productivity Score


export default function WorklogStats({logs}){

  const total = logs.reduce((s,l)=>s+l.hours,0);

  const pending = logs
  .filter(l=>l.status==="Pending")
  .reduce((s,l)=>s+l.hours,0);

  const approved = logs
  .filter(l=>l.status==="Approved")
  .reduce((s,l)=>s+l.hours,0);

  return(

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

      <Card title="Hours This Week" value={total} />

      <Card title="Pending Approval" value={pending} color="text-orange-500"/>

      <Card title="Approved Hours" value={approved} color="text-green-500"/>

      <Card title="Productivity Score" value="9.2" color="text-blue-500"/>

    </div>

  )

}

function Card({title,value,color}){

  return(

    <div className="bg-white p-4 rounded-xl shadow-sm">

      <p className="text-gray-500 text-sm">{title}</p>

      <p className={`text-2xl font-bold ${color}`}>{value}</p>

    </div>

  )

}