import { useState } from "react";
import useStudioSpaces from "../hooks/useStudioSpaces";
import { useAppSelector } from "../store/hook";
import DisplayMessage from "./shared/DisplayMessage";
import type { BookingPayload } from "./type";
import Loader from "./shared/Loader";

interface ConfirmationModalProps {
  closer: () => void;
  totalClose: () => void;
  payload: BookingPayload;
}
const ConfirmationModal = ({
  closer,
  totalClose,
  payload,
}: ConfirmationModalProps) => {
  const { bookStudioSpace } = useStudioSpaces();
  const { loading } = useAppSelector((state) => state.studio);
  const [message, setMessage] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    bookStudioSpace(payload, totalClose, setMessage);
  };

  return (
    <>
      <div
        className="z-[999] w-screen h-screen fixed inset-0 flex items-center justify-center"
        onClick={closer}
      >
        {message && (
          <DisplayMessage type={message.type} message={message.message} />
        )}
        <form
          className="bg-bg-05 sm:w-[500px] w-[90%] rounded-lg p-6 font-roboto border-primary flex flex-col gap-2"
          onClick={(e) => e.stopPropagation()}
          onSubmit={handleSubmit}
        >
          <h2 className="text-center text-xl font-bold">Confirm Booking</h2>
          <p> You are about to book this Studio Space, are you sure?</p>
          <div className=" flex justify-end items-center gap-4 mt-3">
            <button
              className="border border-primary bg-bg-01 px-2 py-1 rounded-md font-medium hover:cursor-pointer"
              onClick={closer}
            >
              No, Cancel
            </button>
            <button
              className="bg-primary text-bg-01 font-medium px-2 py-1 rounded-md hover:cursor-pointer hover:bg-bg-hover w-[6em]"
              type="submit"
            >
              {loading ? (
                <div className="flex justify-center items-center">
                  <Loader />
                </div>
              ) : (
                "Yes, Book"
              )}
            </button>
          </div>
        </form>
      </div>
    </>
  );
};

export default ConfirmationModal;
