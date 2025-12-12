import Image from "next/image";

const ServiceListCard = ({from= 'home'}: {from?: 'home' | 'about'}) => {
  const group1 = [
    "Clean Homes, Happy Hearts",
    "Book manage & pay online",
    "cleanliness Standards",
  ];

  const group2 = [
    "Chemicals free",
    "Eco-Friendly Cleaning",
    "Office and Workplace Cleaning",
  ];
  return (
    <div className={`flex flex-col gap-10 xl:gap-14 ${from !== 'home' ? 'text-md md:text-lg' : ''}`}>
      <p className="font-objectivity">
        Slow and steady wins the race for clean. We provide meticulous, <span className="lg:block">
        dependable, and stress-free cleaning and housekeeping services.</span>
      </p>
      <p className="font-objectivity">
        Like the turtle carrying its home with care, we treat your space <span className="lg:block">
        <span className="lg:block">with the utmost respect, ensuring every corner is thoroughly and <span className="lg:block">
        reliably cleaned. For a sparkling space delivered with a steady,
        </span></span> trustworthy hand.</span>
      </p>
      <div className="grid grid-cols-2">
        <div className="grid grid-rows-3 gap-2">
          {group1.map((item, index) => (
            <div
              key={index}
              className={`flex items-center gap-2 ${from !== 'home' ? 'text-sm md:text-lg' : 'text-xs md:text-sm'}`}
            >
              <Image
                src="/images/svg/check.svg"
                alt="checkmark"
                width={1920}
                height={1080}
                quality={100}
                className="object-contain size-5"
              />
              <p className="font-gothic">{item}</p>
            </div>
          ))}
        </div>
        <div className="grid grid-rows-3 gap-2">
          {group2.map((item, index) => (
            <div
              key={index}
              className={`flex items-center gap-2 ${from !== 'home' ? 'text-sm md:text-lg' : 'text-xs md:text-sm'}`}
            >
              <Image
                src="/images/svg/check.svg"
                alt="checkmark"
                width={1920}
                height={1080}
                quality={100}
                className="object-contain size-5"
              />
              <p className="font-gothic">{item}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ServiceListCard;
