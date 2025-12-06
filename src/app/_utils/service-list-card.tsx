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
        Slow and steady wins the race for clean. We provide meticulous, <br />
        dependable, and stress-free cleaning and housekeeping services.
      </p>
      <p className="font-objectivity">
        Like the turtle carrying its home with care, we treat your space <br />
        with the utmost respect, ensuring every corner is thoroughly and <br />
        reliably cleaned. For a sparkling space delivered with a steady,
        <br /> trustworthy hand.
      </p>
      <div className="grid grid-cols-2">
        <div className="flex flex-col gap-2">
          {group1.map((item, index) => (
            <div
              key={index}
              className={`flex items-center gap-2 ${from !== 'home' ? 'text-sm md:text-lg' : 'text-xs md:text-sm'}`}
            >
              <Image
                src="/images/svg/check.svg"
                alt="checkmark"
                width={20}
                height={20}
                className="object-contain size-5"
              />
              <p className="font-gothic">{item}</p>
            </div>
          ))}
        </div>
        <div className="flex flex-col gap-2">
          {group2.map((item, index) => (
            <div
              key={index}
              className={`flex items-center gap-2 ${from !== 'home' ? 'text-sm md:text-lg' : 'text-xs md:text-sm'}`}
            >
              <Image
                src="/images/svg/check.svg"
                alt="checkmark"
                width={20}
                height={20}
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
