
type AppsHeaderProps = {
  title: string;
  TitleColor: string;
  BgImg: string;
};

const AppsHeader = ({ title, TitleColor, BgImg }: AppsHeaderProps) => {
  return (
    <div
      dir="rtl"
      className="w-full h-[300px] flex flex-col items-center justify-center bg-center bg-cover relative"
      style={{
        backgroundImage: ` url(${BgImg})`,
      }}
    >
      <h1 className="text-white text-[40px] md:text-[64px] font-bold" style={{ color: TitleColor }}>{title}</h1>
    </div>
  );
};

export default AppsHeader;

// linear-gradient(rgba(120, 120, 120, 0.7), rgba(120, 120, 120, 0.7)),