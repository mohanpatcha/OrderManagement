import imgImage2 from "figma:asset/fcd489ab9874b0ea5fa6483098946c08ed2d81a7.png";
import imgImage1 from "figma:asset/e28e2fbae2ff29fcaed655a5313a02dccaebfc9d.png";

function Group48097808() {
  return (
    <div className="absolute contents left-[151.5px] top-[165.32px]">
      <div className="absolute bg-center bg-cover bg-no-repeat h-[490.252px] left-[151.5px] top-[165.32px] w-[822.211px]" data-name="image 2" style={{ backgroundImage: `url('${imgImage2}')` }} />
      <div className="absolute bg-[#ffffff] h-[38.004px] left-[423.32px] top-[165.32px] w-[383.032px]" />
      <div className="absolute bg-[#ffffff] h-[77.642px] left-[756.31px] top-[203.32px] w-[227.749px]" />
    </div>
  );
}

export default function Frame1() {
  return (
    <div className="bg-[#ffffff] relative size-full">
      <div className="absolute bg-center bg-cover bg-no-repeat h-[625px] left-0 top-0 w-[1468px]" data-name="image 1" style={{ backgroundImage: `url('${imgImage1}')` }} />
      <Group48097808 />
    </div>
  );
}