export default function RequestCard({ request }) {
  return (
    <div className="border border-gray-200 rounded-lg p-4 shadow-sm hover:shadow-md transition bg-white">
      <h3 className="text-lg font-semibold text-blue-700">{request.title}</h3>
      <p className="text-gray-600 text-sm mt-2">{request.description}</p>

      <div className="mt-3 flex justify-between items-center">
        <span
          className={`text-xs font-semibold px-2 py-1 rounded ${
            request.status === "approved"
              ? "bg-green-100 text-green-700"
              : request.status === "pending"
              ? "bg-yellow-100 text-yellow-700"
              : "bg-red-100 text-red-700"
          }`}
        >
          {request.status.toUpperCase()}
        </span>

        <button className="text-sm text-blue-700 font-semibold hover:underline">
          View Details
        </button>
      </div>
    </div>
  );
}
