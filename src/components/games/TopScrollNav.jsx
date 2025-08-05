import { Flex, Badge } from "antd";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import ScrollButton from "../homepage/ScrollButton";
import { useAppState } from "../../context/AuthContext";

function TopScrollNav() {
  const { user } = useAppState();
  const navigate = useNavigate();

  function comingSoon(game) {
    return toast.success(`${game} coming soon! We will keep you posted.`, {
      position: "top-center",
    });
  }

  return (
    <div className="overflow-x-auto flex gap-4 gap-x-10 shrink no-scrollbar mx-2 my-4">
      <Flex gap="12px">
        {user ? (
          <Link to="/sports">
            <ScrollButton title="Sports" src="./assets/sports.svg" />
          </Link>
        ) : (
          <ScrollButton
            title="Sports"
            src="./assets/sports.svg"
            onClick={() => navigate("/login")}
          />
        )}

        {user ? (
          <Link to="/playGame/spribe/aviator">
            <ScrollButton title="Aviator" src="/assets/aviator1.svg" />
          </Link>
        ) : (
          <ScrollButton
            title="Aviator"
            src="/assets/aviator1.svg"
            onClick={() => navigate("/login")}
          />
        )}

        {user ? (
          <Link to="/scrollAll/crash">
            <ScrollButton title="Crash" src="./assets/crash.svg" />
          </Link>
        ) : (
          <ScrollButton
            title="Crash"
            src="./assets/crash.svg"
            onClick={() => navigate("/login")}
          />
        )}

        <ScrollButton
          onClick={() => comingSoon("Virtuals")}
          title="Virtuals"
          src="./assets/virtuals.svg"
        />

        {user ? (
          <Link to="/scrollAll/slots">
            <ScrollButton title="Slots" src="./assets/slots.svg" />
          </Link>
        ) : (
          <ScrollButton
            title="Slots"
            src="./assets/slots.svg"
            onClick={() => navigate("/login")}
          />
        )}
      </Flex>
    </div>
  );
}

export default TopScrollNav;
