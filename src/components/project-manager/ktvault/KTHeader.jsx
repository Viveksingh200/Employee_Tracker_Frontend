"use client";

export default function KTHeader() {
  return (
    <div className="mt-24 px-6 lg:px-10">
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-2">
          <button className="px-4 py-2 bg-gray-200 rounded-lg text-sm font-medium">
            All Files
          </button>
          <button className="px-4 py-2 bg-gray-100 rounded-lg text-sm font-medium">
            By Project
          </button>
          <button className="px-4 py-2 bg-gray-100 rounded-lg text-sm font-medium">
            Recent
          </button>
        </div>
        <button className="bg-cyan-500 hover:bg-cyan-600 text-white px-4 py-2 rounded-lg text-sm">
          Upload KT
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {/* recent file cards */}
        {[
          { title: "E-Com Architecture Spec", size: "2.4 MB", updated: "2h ago", icon: "file" },
          { title: "API Endpoint Mapping", size: "856 KB", updated: "5h ago", icon: "link" },
          { title: "Migration Data Plan", size: "1.2 MB", updated: "Yesterday", icon: "table" },
        ].map((item, idx) => (
          <div key={idx} className="bg-white rounded-2xl shadow border border-gray-100 p-6 hover:shadow-md transition">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-gray-100 rounded flex items-center justify-center text-gray-500">
                {item.icon === "file" && <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6M9 16h6M9 8h6m2 0h.01M6 2h13a2 2 0 012 2v16a2 2 0 01-2 2H6a2 2 0 01-2-2V4a2 2 0 012-2z" /></svg>}
                {item.icon === "link" && <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 13a5 5 0 007.53 4.36M10 13l1.5 1.5M14 8a5 5 0 00-7.53-4.36M14 8l-1.5-1.5" /></svg>}
                {item.icon === "table" && <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h18v18H3V3z" /></svg>}
              </div>
              <div>
                <p className="font-medium text-gray-900">{item.title}</p>
                <p className="text-xs text-gray-500">{item.size} • Updated {item.updated}</p>
              </div>
            </div>
          </div>
        ))}
        <div className="flex items-center justify-center border-2 border-dashed border-gray-300 rounded-2xl p-6">
          <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
          <p className="ml-2 text-sm text-gray-500">New Upload</p>
        </div>
      </div>
    </div>
  );
}