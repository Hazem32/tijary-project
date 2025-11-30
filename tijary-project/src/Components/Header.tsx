
type HeaderProps = {
  title: string;
  TitleColor: string;
  BgImg: string;
};

const Header = ({ title, TitleColor, BgImg }: HeaderProps) => {
  return (
    <div
      dir="rtl"
      className="w-full h-[300px] flex flex-col items-center justify-center bg-center bg-cover relative"
      style={{
        backgroundImage: `linear-gradient(rgba(4, 15, 40, 0.7), rgba(4, 15, 40, 0.7)), url(${BgImg})`,
      }}
    >
      <h1 className="text-white text-[40px] md:text-[64px] font-bold" style={{ color: TitleColor }}>{title}</h1>
    </div>
  );
};

export default Header;
