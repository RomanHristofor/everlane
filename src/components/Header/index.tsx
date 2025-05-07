import React, {useEffect, useState} from "react";
import MainMenu from "./Menu/MainMenu";
import Logo from "./Logo";
import RightMenu from "./Menu/RightMenu";
import BurgerIcon from "./Menu/BurgerIcon";
import BottomMenu from "./Menu/BottomMenu";
import MobileDrawerMenu from "./Menu/MobileMenu";

interface Props {
  className?: string;
}

export default function Header({ className = "" }: Props) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const toggleMenu = () => setIsMenuOpen((prev) => !prev);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsMenuOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <>
      <header className={`relative z-10 w-full bg-white`}>
        {/*<TopBar />*/}
        <div className="flex flex-col items-center gap-5 w-full">
          <div className="flex items-center justify-between w-full border border-[#ddd] px-20 md:px-5 py-3">
            <MainMenu isOpen={isMenuOpen} />
            {/*<MobileDrawerMenu isOpen={isMenuOpen} onClose={toggleMenu}/>*/}
            <Logo/>
            <RightMenu/>
            <BurgerIcon isOpen={isMenuOpen} onClick={toggleMenu}/>
          </div>
          <BottomMenu />
        </div>
      </header>
    </>
  );
}
