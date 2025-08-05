import { Carousel } from "antd";

function CorouselBanner() {
  return (
    <div className="lg:grid lg:grid-cols-[20vw,1fr,20vw] sm:min-w-full rounded">
      <div className="col-span-3 px-2 lg:mb-2  w-full md:h-[12rem] h-[6rem] rounded">
        <Carousel
          autoplay
          dots={false}
          infinite={true}
          className="md:h-[12rem] h-[6rem] rounded"
        >
          <img
            src="/aero-banner.avif"
            alt="most populars banner"
            className="object-fit  md:h-[12rem] h-[6rem] rounded"
          />
          <img
            src="/aviator-banner.avif"
            alt="most populars banner"
            className="object-fit  md:h-[12rem] h-[6rem] rounded"
          />
          <img
            src="/aviatrix-banner.avif"
            alt="most populars banner"
            className="object-fit  md:h-[12rem] h-[6rem] rounded"
          />
        </Carousel>
      </div>
    </div>
  );
}

export default CorouselBanner;
