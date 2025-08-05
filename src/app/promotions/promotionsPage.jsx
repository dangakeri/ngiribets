import MoveBack from "../../components/MoveBack";
import PromotionsCard from "../../components/promotions/PromotionsCard";

function PromotionsPage() {
  return (
    <div className="min-h-screen bg-bgBody  overflow-y-scroll no-scrollbar ">
      <MoveBack />
      {/* <Navbar /> */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6 p-3 mb-16 max-w-6xl mx-auto">
        <PromotionsCard src="/aero-banner.avif" gametitle="Aero freebets" />
        <PromotionsCard
          src="/aviator-banner.avif"
          gametitle="Aviator Freebets"
        />
        <PromotionsCard
          src="/aviatrix-banner.avif"
          gametitle="Aviator freebets"
        />
      </div>
    </div>
  );
}

export default PromotionsPage;
