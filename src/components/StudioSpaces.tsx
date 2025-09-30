import { useEffect, useState } from "react";
import { FaMoneyBillWave } from "react-icons/fa";
import { IoMdTime, IoIosArrowDown, IoIosArrowUp } from "react-icons/io";
import { TbCurrencyNaira } from "react-icons/tb";
import { AddComma, CapitalandLowerCase } from "../utilities/constant";
import { FaArrowRightLong } from "react-icons/fa6";
import { useAppSelector } from "../store/hook";
import useStudioSpaces from "../hooks/useStudioSpaces";
import LazyLoading from "./LazyLoading";
import BookStudio from "./BookStudio";

const StudioSpaces = () => {
  const [dropDown, setDropDown] = useState<number | null>(null);
  const { loading, studio } = useAppSelector((state) => state.studio);
  const { getStudioSpaces } = useStudioSpaces();
  const [bookStudio, setBookStudio] = useState<boolean>(false);
  const [selectedSpaceId, setSelectedSpaceId] = useState<string>("");

  useEffect(() => {
    getStudioSpaces();
  }, []);

  return (
    <>
      <div className="flex items-center justify-center mt-20 w-full mb-8">
        <div className="flex items-center justify-center flex-col text-center">
          <p className="italic font-playFair font-semibold sm:text-xl text-base text-primary text-center">
            Studio Spaces
          </p>

          <h1 className="font-bold font-roboto mt-4 !text-3xl sm:!text-5xl">
            Popular Studios
          </h1>

          <div className="grid xl:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-6 mt-15 sm:mt-25 font-roboto">
            {loading
              ? Array.from({ length: 6 }).map((_, i) => <LazyLoading key={i} />)
              : studio.map((space, i) => (
                  <div
                    className="sm:w-[340px] w-[90%] border border-primary rounded-xl shadow-lg mx-auto"
                    key={space.id + i}
                  >
                    <img
                      src={space.imageUrl}
                      alt="Studio Spaces Images"
                      className="w-full h-[250px] rounded-t-xl rounded-b-2xl"
                      onError={(e) => {
                        e.currentTarget.src = "/fallback-image.png";
                      }}
                    />

                    <div className="bg-bg-01 p-4 flex flex-col gap-1 m-1">
                      <h3 className="font-roboto text-lg font-bold">
                        {space.name}
                      </h3>
                      <p className="text-primaryText01">{space.description}</p>

                      <div className="flex justify-between items-center">
                        <p className="flex items-center gap-1 text-primary">
                          <span>
                            <IoMdTime />
                          </span>
                          <span>{CapitalandLowerCase(space.frequency)}</span>
                        </p>
                        <p className="flex items-center gap-1 text-primary">
                          <span>
                            <FaMoneyBillWave />
                          </span>
                          <span className="flex items-center justify-center">
                            {space.currency === "NGN" && <TbCurrencyNaira />}
                            {AddComma(space.fee.toLocaleString())}
                          </span>
                        </p>
                      </div>

                      <div className="flex items-center justify-between mt-4 relative">
                        <h2
                          className="font-medium flex items-center justify-center gap-1 bg-bg-06 p-2 rounded-lg hover:cursor-pointer"
                          onClick={() => setDropDown(dropDown === i ? null : i)}
                        >
                          <span>Features</span>
                          <span>
                            {dropDown !== i ? (
                              <IoIosArrowDown />
                            ) : (
                              <IoIosArrowUp />
                            )}
                          </span>
                        </h2>

                        <button
                          className="bg-primary flex justify-center items-center text-bg-01 px-2 py-1 gap-2 rounded-md hover:cursor-pointer hover:bg-bg-hover font-medium"
                          onClick={() => {
                            setSelectedSpaceId(space.id);
                            setBookStudio(true);
                          }}
                        >
                          <span>Book Now</span>
                          <span>
                            <FaArrowRightLong />
                          </span>
                        </button>

                        {dropDown === i && (
                          <div className="border border-primary rounded-md p-2 bg-bg-02 absolute top-12 w-full">
                            {space.features.map((sp) => (
                              <p className=" ">{sp}</p>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
          </div>
        </div>
      </div>
      {bookStudio && (
        <BookStudio
          closer={() => setBookStudio(false)}
          fee={studio.map((space) => space.fee)}
          spaceId={selectedSpaceId}
        />
      )}
    </>
  );
};

export default StudioSpaces;
