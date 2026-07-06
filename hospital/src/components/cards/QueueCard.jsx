const QueueCard = ({
  queueNumber,
  patientName,
  department,
  waitingTime,
  status,
}) => {
  const getStatusColor = () => {
    switch (status) {
      case "Waiting":
        return "bg-yellow-100 text-yellow-700";

      case "In Consultation":
        return "bg-green-100 text-green-700";

      case "Completed":
        return "bg-blue-100 text-blue-700";

      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-md p-5 border border-gray-100 hover:shadow-lg transition duration-300">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-blue-600">
            #{queueNumber}
          </h2>

          <p className="font-semibold text-gray-800 mt-2">
            {patientName}
          </p>

          <p className="text-gray-500">
            {department}
          </p>
        </div>

        <span
          className={`px-4 py-2 rounded-full text-sm font-semibold ${getStatusColor()}`}
        >
          {status}
        </span>
      </div>

      <div className="mt-4 border-t pt-3">
        <p className="text-gray-500 text-sm">
          Estimated Waiting Time
        </p>

        <h3 className="text-xl font-bold text-red-500">
          {waitingTime} mins
        </h3>
      </div>
    </div>
  );
};

export default QueueCard;
