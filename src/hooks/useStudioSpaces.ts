import axios from "axios";
import { useAppDispatch } from "../store/hook";
import {
  loadStudioSpaces,
  startLoading,
  bookStudio,
} from "../store/slice/studioSlice";
import type { StudioSpace, BookingPayload } from "../components/type";

const useStudioSpaces = () => {
  const dispatch = useAppDispatch();

  const getStudioSpaces = async () => {
    dispatch(startLoading());
    try {
      const response = await axios.get(
        `https://space-server-1.onrender.com/v1/spaces?page=1&limit=10`
      );

      setTimeout(() => {
        if (response) {
          const result: StudioSpace[] = response?.data?.data?.results || [];

          const repeatedSpaces = Array.from(
            { length: 6 },
            (_, i) => result[i % result.length]
          );
          dispatch(loadStudioSpaces(repeatedSpaces));
        }
      }, 1000);
    } catch (err) {
      console.error(err);
    }
  };

  const bookStudioSpace = async (
    payload: BookingPayload,
    totalClose: () => void,
    setMessage: (
      type: { type: "success" | "error"; message: string } | null
    ) => void
  ) => {
    dispatch(startLoading());
    try {
      const response = await axios.post(
        "https://space-server-1.onrender.com/v1/bookings/new",
        payload,
        {
          headers: { "Content-Type": "application/json" },
        }
      );

      setTimeout(() => {
        if (response) {
          dispatch(bookStudio(response.data.message));
          setTimeout(() => {
            setMessage({
              type: "success",
              message: "Studio Space booked successfully 🎉",
            });
            setTimeout(() => {
              totalClose();
            }, 2000);
          }, 2000);
        }
      }, 2000);
    } catch (err) {
      const errorMessage =
        typeof err === "object" && err !== null && "message" in err
          ? (err as { message?: string }).message ??
            "Failed to book Studio Space. Please try again."
          : "Failed to book Studio Space. Please try again.";
      setTimeout(() => {
        setMessage({ type: "error", message: errorMessage });
        setTimeout(() => {
          totalClose();
        }, 2000);
      }, 2000);
      console.error(err);
    } finally {
      getStudioSpaces();
    }
  };
  return { getStudioSpaces, bookStudioSpace };
};

export default useStudioSpaces;
