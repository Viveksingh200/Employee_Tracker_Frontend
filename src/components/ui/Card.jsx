export default function Card({ title, subtitle, right, children, className = "" }) {
  return (
    <div className={`bg-white border rounded-2xl shadow-sm ${className}`}>
      {(title || subtitle || right) && (
        <div className="p-4 border-b flex items-start justify-between gap-4">
          <div>
            {title ? <h3 className="font-semibold">{title}</h3> : null}
            {subtitle ? <p className="text-sm text-gray-500 mt-1">{subtitle}</p> : null}
          </div>
          {right ? <div>{right}</div> : null}
        </div>
      )}
      <div className="p-4">{children}</div>
    </div>
  );
}