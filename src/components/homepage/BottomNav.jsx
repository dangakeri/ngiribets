"use client";
import { NavLink } from "react-router-dom";
import styled from "styled-components";
import { useAppState } from "../../context/AuthContext";
import { Home2, Gift, HambergerMenu } from "iconsax-react";
import toast from "react-hot-toast";

const StyledNavLink = styled(NavLink)`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-decoration: none;
  color: #fff;
  transition: color 0.3s;

  &.active {
    color: #66fd4d;
  }
`;

function BottomNav() {
  const { user } = useAppState();
  function comingSoon(game) {
    return toast.success(`${game} coming soon! We will keep you posted.`, {
      position: "top-center",
    });
  }

  return (
    <div className="left-0 right-0 fixed bottom-0 z-10 lg:grid lg:grid-cols-[20vw,1fr,20vw] sm:min-w-full">
      <div className="hidden lg:block"></div>
      <div className="flex items-center justify-between px-4 h-16 bg-secondary pt-3">
        <StyledNavLink to="/home" end>
          {({ isActive }) => (
            <div className="flex flex-col items-center justify-center gap-1 cursor-pointer">
              <Home2 size="24" color={isActive ? "#66FD4D" : "#fff"} />
              <p
                className={`font-normal text-sm ${
                  isActive ? "text-[#66FD4D]" : "text-textGrey"
                }`}
              >
                Home
              </p>
            </div>
          )}
        </StyledNavLink>
        <StyledNavLink to={!user ? "/login" : `/sports`}>
          {({ isActive }) => (
            <div className="flex flex-col items-center justify-center gap-1">
              <img src="./assets/sports.svg" className="h-[24px]" />
              <p
                className={`font-normal text-sm
                  text-textGrey
                `}
              >
                Sports
              </p>
            </div>
          )}
        </StyledNavLink>{" "}
        <StyledNavLink to={user ? `/playGame/spribe/aviator` : "profile"}>
          {({ isActive }) => (
            <div className="flex flex-col items-center justify-center gap-1">
              <img src="./assets/aviator1.svg" className="h-[24px]" />
              <p
                className={`font-normal text-sm ${
                  isActive ? "text-primary" : "text-textGrey"
                }`}
              >
                Aviator
              </p>
            </div>
          )}
        </StyledNavLink>
        <StyledNavLink to="/promotion">
          {({ isActive }) => (
            <div className="flex flex-col items-center justify-center gap-1">
              <Gift size="24" color={isActive ? "#66FD4D" : "#fff"} />
              <p
                className={`font-normal text-sm ${
                  isActive ? "text-primary" : "text-textGrey"
                }`}
              >
                Promos
              </p>
            </div>
          )}
        </StyledNavLink>
        <StyledNavLink to={user ? "/profile" : "/login"}>
          {({ isActive }) => (
            <div className="flex flex-col items-center justify-center gap-1">
              <HambergerMenu size="24" color={isActive ? "#66FD4D" : "#fff"} />
              <p
                className={`font-normal text-sm ${
                  isActive ? "text-primary" : "text-textGrey"
                }`}
              >
                More
              </p>
            </div>
          )}
        </StyledNavLink>
      </div>
    </div>
  );
}

export default BottomNav;
