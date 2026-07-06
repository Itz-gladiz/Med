const Input = ({
  label,
  type = "text",
  value,
  onChange,
  placeholder,
  required = false,
}) => {
  return (
    <div className="mb-4">
      {label && (
        <label className="block mb-2 text-sm font-medium">
          {label}
        </label>
      )}

      <input
        type={type}
        value={value}
        required={required}
        onChange={onChange}
        placeholder={placeholder}
        className="
          w-full
          border
          rounded-lg
          px-4
          py-2
          focus:ring-2
          focus:ring-blue-500
          outline-none
        "
      />
    </div>
  );
};

export default Input;