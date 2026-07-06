import Button from "../common/Button";

const PageHeader = ({
  title,
  subtitle,
  buttonText,
  onButtonClick,
}) => {
  return (
    <div className="flex justify-between items-center mb-6">

      <div>

        <h1 className="text-3xl font-bold">
          {title}
        </h1>

        <p className="text-gray-500 mt-1">
          {subtitle}
        </p>

      </div>

      {buttonText && (
        <Button onClick={onButtonClick}>
          {buttonText}
        </Button>
      )}

    </div>
  );
};

export default PageHeader;