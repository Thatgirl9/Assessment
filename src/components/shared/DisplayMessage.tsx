interface MessageProps {
  type: "success" | "error";
  message: string;
  onClose?: () => void;
}

const DisplayMessage = ({ type, message, onClose }: MessageProps) => {
  return (
    <div
      className={`fixed top-4 right-4 px-4 py-3 rounded-md shadow-lg text-bg-01 font-medium transition-all duration-300
        ${type === "success" ? "bg-green-600" : "bg-red-600"}`}
    >
      <div className="flex items-center justify-between gap-4">
        <span>{message}</span>
        {onClose && (
          <button
            onClick={onClose}
            className="ml-2 text-bg-01 font-bold hover:text-gray-200"
          >
            ×
          </button>
        )}
      </div>
    </div>
  );
};

export default DisplayMessage;
