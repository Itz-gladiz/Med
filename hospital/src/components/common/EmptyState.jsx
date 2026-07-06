import { Inbox } from "lucide-react";

const EmptyState = ({
  title = "No Data",
  message = "Nothing to display.",
}) => {
  return (
    <div className="text-center py-12">

      <Inbox
        size={60}
        className="mx-auto text-gray-400"
      />

      <h3 className="mt-4 text-lg font-semibold">
        {title}
      </h3>

      <p className="text-gray-500 mt-2">
        {message}
      </p>

    </div>
  );
};

export default EmptyState;