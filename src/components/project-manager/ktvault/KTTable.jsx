"use client";

import KTTableRow from "./KTTableRow";

export default function KTTable() {
  const docs = [
    {
      id: 1,
      name: "Backend Architecture V2.pdf",
      category: "Technical Spec",
      project: "E-Com Platform",
      uploadedBy: "Raj Patel",
      date: "Oct 24, 2023",
      size: "4.2 MB",
    },
    {
      id: 2,
      name: "Deployment Scripts.docx",
      category: "Handover",
      project: "Alpha Revamp",
      uploadedBy: "Emma W.",
      date: "Oct 22, 2023",
      size: "128 KB",
    },
    {
      id: 3,
      name: "Walkthrough Session.mp4",
      category: "Knowledge Transfer",
      project: "Cloud Shift",
      uploadedBy: "David O.",
      date: "Oct 20, 2023",
      size: "145 MB",
    },
  ];

  return (
    <div className="mt-4 bg-white rounded-b-2xl border border-t-0 border-gray-200 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="px-6 py-4 text-left">
                <p className="text-xs font-bold text-gray-600 uppercase tracking-wider">
                  DOCUMENT NAME
                </p>
              </th>
              <th className="px-6 py-4 text-left">
                <p className="text-xs font-bold text-gray-600 uppercase tracking-wider">
                  CATEGORY
                </p>
              </th>
              <th className="px-6 py-4 text-left">
                <p className="text-xs font-bold text-gray-600 uppercase tracking-wider">
                  PROJECT
                </p>
              </th>
              <th className="px-6 py-4 text-left">
                <p className="text-xs font-bold text-gray-600 uppercase tracking-wider">
                  UPLOADED BY
                </p>
              </th>
              <th className="px-6 py-4 text-left">
                <p className="text-xs font-bold text-gray-600 uppercase tracking-wider">
                  DATE
                </p>
              </th>
              <th className="px-6 py-4 text-left">
                <p className="text-xs font-bold text-gray-600 uppercase tracking-wider">
                  SIZE
                </p>
              </th>
              <th className="px-6 py-4"></th>
            </tr>
          </thead>
          <tbody>
            {docs.map((doc) => (
              <KTTableRow
                key={doc.id}
                name={doc.name}
                category={doc.category}
                project={doc.project}
                uploadedBy={doc.uploadedBy}
                date={doc.date}
                size={doc.size}
              />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}