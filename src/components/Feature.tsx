import { GrMoney } from "react-icons/gr";
import { RiPhoneFindLine } from "react-icons/ri";
import { GiSpaceSuit } from "react-icons/gi";

const Feature = () => {
  const featureData = [
    {
      icon: <GrMoney />,
      title: "Best Price Guarantee",
      text: "Get the most value for your money. We ensure competitive rates across all studio spaces.",
    },
    {
      icon: <RiPhoneFindLine />,
      title: "Easy & Quick Booking",
      text: "Reserve your preferred studio in just a few clicks — fast, simple, and hassle-free.",
    },
    {
      icon: <GiSpaceSuit />,
      title: "Verified Studio Spaces",
      text: "Every studio is vetted for quality and reliability, so you can focus on creating.",
    },
  ];
  return (
    <div className="bg-bg-02 p-6 sm:p-8 md:p-12 w-full">
      <div className="flex items-center justify-center lg:justify-between flex-wrap sm:flex-row flex-col gap-5 lg:gap-0">
        {featureData.map((features) => (
          <div className="flex items-center gap-4 ">
            <span className="text-5xl text-primary">{features.icon}</span>
            <div className="flex gap-2 flex-col">
              <h2 className="font-bold text-xl">{features.title}</h2>
              <p className="text-primaryText02 sm:w-[26ch] w-full">
                {features.text}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Feature;
