import { useFormik } from "formik";
import { useState, useEffect } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { initialValue, validationSchema } from "../utilities/validation";
import Input from "./shared/Input";
import ConfirmationModal from "./ConfirmationModal";
import type { BookingPayload } from "./type";
import { formatDate } from "../utilities/constant";

interface BookStudio {
  closer: () => void;
  fee: number[];
  spaceId: string;
}
const BookStudio = ({ closer, fee, spaceId }: BookStudio) => {
  const [date, setDate] = useState<Date | null>(null);
  const [time, setTime] = useState<string>("");
  const [cost, setCost] = useState<number>(0);
  const [openTimeSlot, setOpenTimeSlot] = useState<boolean>(false);
  const [selectedTime, setSelectedTime] = useState<string>("");
  const [confirmationModal, setConfirmationModal] = useState<boolean>(false);
  const [payload, setPayload] = useState<BookingPayload>({
    spaceId: "",
    date: "",
    slots: [],
    note: "",
  });
  const { errors, values, setFieldValue, handleSubmit, touched, isValid } =
    useFormik({
      initialValues: initialValue,
      validationSchema,
      onSubmit: (values) => {
        const payload = {
          spaceId,
          date: values.date ? formatDate(values.date) : "",
          slots: [values.time],
          note: values.notes || "No notes",
        };
        if (isValid) {
          setConfirmationModal(true);
        }
        setPayload(payload);
      },
      onReset: () => {
        closer();
      },
    });

  function generateTimeSlots(startHour: number, endHour: number) {
    const slots: string[] = [];
    const current = new Date();
    current.setHours(startHour, 0, 0, 0);

    const end = new Date();
    end.setHours(endHour, 0, 0, 0);

    while (current < end) {
      const hours = current.getHours().toString().padStart(2, "0");
      const minutes = current.getMinutes().toString().padStart(2, "0");
      slots.push(`${hours}:${minutes}`);
      current.setMinutes(current.getMinutes() + 30);
    }

    return slots;
  }
  const timeSlots = generateTimeSlots(8, 22);

  const calculateCost = () => {
    if (time) {
      const calculated = 1.2 * fee[0];
      setCost(calculated);
      setFieldValue("cost", calculated);
    }
  };
  useEffect(() => {
    calculateCost();
  }, [time, fee]);

  const handleSelectTime = (slot: string) => {
    setTime(slot);
    setFieldValue("time", slot);
    setCost(30);
    setOpenTimeSlot(false);
  };
  return (
    <>
      <div
        className="z-[999] w-screen h-screen fixed inset-0 flex items-center justify-center"
        onClick={closer}
      >
        <div className="bg-black opacity-40 w-full h-full  overflow-y-auto absolute inset-0"></div>
        <form
          className="bg-bg-01 relative md:w-[520px] w-[90%] rounded-lg p-6 font-roboto h-[90%] sm:h-fit overflow-y-auto"
          onClick={(e) => e.stopPropagation()}
          onSubmit={handleSubmit}
        >
          <div>
            <h2 className="font-semibold text-center text-2xl">
              Book a{" "}
              <span className="text-primary font-playFair italic">Studio</span>{" "}
              Space
            </h2>
          </div>

          <div className=" my-4 flex flex-col gap-3">
            <div className="flex sm:flex-row flex-col gap-4 items-center ">
              {" "}
              <Input
                label="FirstName"
                name={"First Name"}
                value={values.firstName}
                onChange={(
                  e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
                ) => {
                  setFieldValue("firstName", e.target.value);
                }}
                placeholder="John"
                errorMessage={(touched?.firstName && errors?.firstName) || ""}
                type="text"
              />
              <Input
                label="LastName"
                name={"Last Name"}
                value={values.lastName}
                onChange={(
                  e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
                ) => {
                  setFieldValue("lastName", e.target.value);
                }}
                placeholder="Doe"
                errorMessage={(touched?.lastName && errors?.lastName) || ""}
                type="text"
              />
            </div>
            <div className="flex sm:flex-row flex-col gap-4 items-center w-full">
              <Input
                label="Email"
                name={"Email"}
                value={values.email}
                onChange={(
                  e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
                ) => {
                  setFieldValue("email", e.target.value);
                }}
                placeholder="johndoe@gmail.com"
                errorMessage={(touched?.email && errors?.email) || ""}
                type="email"
              />

              <Input
                label="PhoneNumber"
                name={"Phone Number"}
                value={values.phoneNumber}
                onChange={(
                  e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
                ) => {
                  setFieldValue("phoneNumber", e.target.value);
                }}
                placeholder="+23480xxxxxxxxx"
                errorMessage={
                  (touched?.phoneNumber && errors?.phoneNumber) || ""
                }
              />
            </div>
            <div className="flex gap-4 sm:flex-row flex-col items-center w-full">
              <label className="flex flex-col gap-1 font-semibold text-base w-1/2 sm:w-full">
                Select Date
                <DatePicker
                  className="h-[2em] rounded-md outline-0 border-primary border-[1.1px] p-2 placeholder:text-primaryText01 font-normal text-primaryText02 w-full"
                  selected={date}
                  onChange={(d) => {
                    setDate(d);
                    setFieldValue("date", d);
                  }}
                  minDate={new Date()}
                  dateFormat="d-MM-yyyy"
                  placeholderText="Select Date"
                  name="date"
                />
                <span className="text-error text-sm">
                  {(touched?.date && errors?.date) || ""}
                </span>
              </label>

              <div className=" relative sm:w-full w-1/2">
                <label className="flex flex-col gap-1 font-semibold text-base sm:w-full w-1/2">
                  Select Time
                  <input
                    className="h-[2em] rounded-md outline-0 border-primary border-[1.1px] p-2 placeholder:text-primaryText01 font-normal text-primaryText02 w-full"
                    placeholder="8:00"
                    onClick={() => setOpenTimeSlot(true)}
                    value={selectedTime}
                    onChange={(e) => {
                      setSelectedTime(e.target.value);
                      setFieldValue("time", e.target.value);
                    }}
                    name="time"
                  />
                  <span className="text-error text-sm">
                    {(touched?.time && errors?.time) || ""}
                  </span>
                </label>

                {openTimeSlot && (
                  <div className="w-full absolute top-18 grid grid-cols-3 gap-2 max-h-40 overflow-y-auto border p-2 rounded bg-bg-02 border-primary ">
                    {timeSlots.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => {
                          handleSelectTime(slot);
                          setSelectedTime(slot);
                        }}
                        className={`p-1 rounded border ${
                          time === slot
                            ? "bg-bg-03 text-bg-01"
                            : "bg-bg-01 hover:bg-bg-04 hover:cursor-pointer"
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
            <Input
              label="Cost"
              name={"Cost (₦)"}
              value={cost ? `₦${cost.toLocaleString()}` : ""}
              onChange={(e) => {
                setFieldValue("cost", cost.toLocaleString());
                setCost(parseFloat(e.target.value.replace(/₦|,/g, "")));
              }}
              placeholder="₦100,000"
              errorMessage={""}
              readOnly
            />

            <Input
              label="Notes"
              name={"Notes (Optional)"}
              value={values.notes}
              onChange={(
                e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
              ) => setFieldValue("notes", e.target.value)}
              placeholder="Add Notes..."
              errorMessage={""}
              textarea
            />
          </div>

          <div className=" flex justify-end items-center gap-4">
            <button
              className="border border-primary bg-bg-01 px-2 py-1 rounded-md font-medium hover:cursor-pointer hover:bg-bg-05"
              onClick={closer}
            >
              Cancel
            </button>
            <button
              className="bg-primary text-bg-01 font-medium px-2 py-1 rounded-md hover:cursor-pointer hover:bg-bg-hover"
              type="submit"
            >
              Confirm Booking
            </button>
          </div>
        </form>
      </div>
      {confirmationModal && (
        <ConfirmationModal
          closer={() => setConfirmationModal(false)}
          totalClose={() => {
            setConfirmationModal(false);
            closer();
          }}
          payload={payload}
        />
      )}
    </>
  );
};

export default BookStudio;
