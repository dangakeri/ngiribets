import { Link, useNavigate } from "react-router";
import { useAppState } from "../../../context/AuthContext";
import toast from "react-hot-toast";

function ImoonBetsCard({ src, gameTitle, gameID }) {
  const { user } = useAppState();
  const navigate = useNavigate();

  if (!user) {
    return (
      <div
        onClick={() => {
          toast.error("Sign In to get started");
          navigate("/login");
        }}
        className="rounded-2xl cursor-pointer flex flex-col justify-center items-center object-cover mt-4 bg-secondary"
      >
        <img
          src={src}
          crossOrigin="anonymous"
          alt={gameTitle}
          className="object-fill h-full w-full lg:h-[200px] rounded-lg"
        />
      </div>
    );
  }

  return (
    <Link
      to={`/imoonPlayGame/${gameID}`}
      className="rounded-lg cursor-pointer flex flex-col justify-center items-center object-cover mt-4 bg-secondary"
    >
      <img
        src={src}
        crossOrigin="anonymous"
        alt={gameTitle}
        className="object-fill h-full w-full lg:h-[200px] rounded-lg"
      />
    </Link>
  );
}
export default ImoonBetsCard;
