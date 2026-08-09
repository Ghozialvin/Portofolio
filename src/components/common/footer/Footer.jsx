import logo from "@assets/logo/logo.png";
import { navItems } from "@config/navigation";

const copyrightYear = new Date().getFullYear();

const Footer = () => {
  return (
    <div className="pt-15 md:pt-10 content max-2xl:px-3">
      <div className="flex max-md:flex-col justify-between mx-0 items-center h-full w-full text-neutral-200">
        <a href="#introduction" className="flex items-center border-0">
          <img src={logo} className="h-8 sm:h-14 rounded-2xl" alt="logo" />
        </a>
        <div className="mx-7 max-md:my-7 text-center">
          {navItems.map((item) => (
            <a
              key={item.id}
              className="mx-2 group inline-block relative w-fit text-[12px] sm:text-[16px]"
              href={`#${item.sectionId}`}
            >
              {item.name}
              <span className="absolute left-0 bottom-0 h-0.5 w-full bg-white scale-x-0 duration-300 group-hover:scale-x-100"></span>
            </a>
          ))}
        </div>
        <p className="text-[12px] sm:text-[16px]">
          
        </p>
        {/* <p className="text-[12px] sm:text-[16px]">
          Copyright &copy; {copyrightYear} Picto.
        </p> */}
      </div>
      <p className="text-white text-center max-xs:text-[12px] max-md:text-[14px] w-full py-10">
        Website Potfolio Ghozi Alvin
      </p>
      {/* <p className="text-white text-center max-xs:text-[12px] max-md:text-[14px] w-full py-10">
        Design Template{" "}
        <a
          href="https://www.themewagon.com"
          className="underline font-bold"
          target="_blank"
          rel="noopener noreferrer"
        >
          ThemeWagon
        </a>
      </p> */}
    </div>
  );
};

export default Footer;
