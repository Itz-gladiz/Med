const StatsCard = ({
  title,
  value,
  icon,
  color = "bg-blue-500",
  textColor = "text-white",
}) => {
  return (
    <div className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition duration-300 border border-gray-100">
      <div className="flex justify-between items-center">
        <div>
          <p className="text-gray-500 text-sm font-medium">{title}</p>

          <h2 className="text-3xl font-bold mt-2 text-gray-800">
            {value}
          </h2>
        </div>

        <div
          className={`w-14 h-14 rounded-xl flex items-center justify-center ${color} ${textColor}`}
        >
          {icon}
        </div>
      </div>
    </div>
  );
};

export default StatsCard;
