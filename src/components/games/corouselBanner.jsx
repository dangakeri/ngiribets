import { Carousel } from "antd";
const contentStyle = {
  height: "160px",
  color: "#fff",
  lineHeight: "160px",
  textAlign: "center",
  background: "#364d79",
};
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
            src="/assets/banner1.png"
            alt="most populars banner"
            className="object-fit  md:h-[12rem] h-[6rem] rounded"
          />
          <img
            src="/assets/banner2.png"
            alt="most populars banner"
            className="object-fit  md:h-[12rem] h-[6rem] rounded"
          />
          <img
            src="/assets/banner3.png"
            alt="most populars banner"
            className="object-fit  md:h-[12rem] h-[6rem] rounded"
          />
        </Carousel>
      </div>
    </div>
  );
}

export default CorouselBanner;
