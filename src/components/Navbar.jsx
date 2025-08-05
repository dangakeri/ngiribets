import { useState } from "react";
import Button from "./button";
import { useAppState } from "../context/AuthContext";
import AuthNavs from "./auth/AuthNavs";
import Deposit from "./auth/Deposit";
import { Link } from "react-router";
import { Profile } from "iconsax-react";

function Navbar({}) {
  const { user } = useAppState();

  const [isModalOpen, setIsModalOpen] = useState(false);
  function showModal() {
    setIsModalOpen(true);
  }

  return (
    <nav className="flex justify-between items-center w-full lg:p-4 px-2 py-2 bg-secondary text-textGrey ">
      <div>
        <Link to={`/`}>
          <img
            src="/assets/betnasi-logo.png"
            alt="logo"
            className="h-[3rem] lg:w-auto xs:w-auto xs:h-[2rem]"
          />
        </Link>
      </div>
      {!user && <AuthNavs />}

      {user && <Deposit showModal={showModal} showModalOpen={isModalOpen} />}
    </nav>
  );
}

export default Navbar;
