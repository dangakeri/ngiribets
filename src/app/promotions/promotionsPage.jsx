import MoveBack from "../../components/MoveBack";
import Navbar from "../../components/Navbar";
import PromotionsCard from "../../components/promotions/PromotionsCard";

function PromotionsPage() {
  return (
    <div className="min-h-screen bg-bgBody  overflow-y-scroll no-scrollbar ">
      <MoveBack />
      {/* <Navbar /> */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6 p-3 mb-16 max-w-6xl mx-auto">
        <PromotionsCard
          src="/assets/banner1.png"
          gametitle="Crash Royale Free Bets"
        />
        <PromotionsCard
          src="/assets/banner2.png"
          gametitle="Crash 1917 Free Bets"
        />
        <PromotionsCard
          src="/assets/banner3.png"
          gametitle="AviatorFree Bets"
        />
      </div>
    </div>
  );
}

export default PromotionsPage;
