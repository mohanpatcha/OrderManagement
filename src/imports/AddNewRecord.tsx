import svgPaths from "./svg-6ao0wyvzck";

function IconsClose24Px() {
  return (
    <button
      className="absolute block cursor-pointer left-[760px] size-6 top-[15px]"
      data-name="Icons/close_24px"
    >
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 24 24"
      >
        <g id="Icons/close_24px">
          <path d={svgPaths.p3fd9e500} fill="var(--fill-0, white)" id="icon" />
        </g>
      </svg>
    </button>
  );
}

function Button() {
  return (
    <div
      className="absolute h-[39px] rounded-[100px] top-[510px] translate-x-[-50%] w-[149px]"
      data-name="button"
      style={{ left: "calc(50% - 61px)" }}
    >
      <div className="box-border content-stretch flex flex-col gap-2 h-[39px] items-center justify-center overflow-clip px-6 py-2.5 relative w-[149px]">
        <div
          className="flex flex-col font-['Roboto:Medium',_sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#65b230] text-[14px] text-center text-nowrap tracking-[0.1px]"
          style={{ fontVariationSettings: "'wdth' 100" }}
        >
          <p className="adjustLetterSpacing block leading-[20px] whitespace-pre">
            Button Name
          </p>
        </div>
      </div>
      <div
        aria-hidden="true"
        className="absolute border border-[#7fb553] border-solid inset-0 pointer-events-none rounded-[100px]"
      />
    </div>
  );
}

function Button1() {
  return (
    <button
      className="absolute bg-[#65b230] box-border content-stretch cursor-pointer flex flex-col gap-2.5 items-center justify-center overflow-clip px-6 py-2.5 rounded-[100px] top-[510px] translate-x-[-50%] w-[149px]"
      data-name="button"
      style={{ left: "calc(50% + 108px)" }}
    >
      <div
        className="flex flex-col font-['Roboto:Medium',_sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#ffffff] text-[14px] text-center text-nowrap tracking-[0.1px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="adjustLetterSpacing block leading-[20px] whitespace-pre">
          Button Name
        </p>
      </div>
    </button>
  );
}

export default function AddNewRecord() {
  return (
    <div
      className="bg-[#ffffff] overflow-clip relative rounded-2xl size-full"
      data-name="Add New Record"
    >
      <div className="absolute bg-[#64b230] h-[53px] left-0 top-0 w-[801px]" />
      <div className="absolute flex flex-col font-['Inter:Medium',_sans-serif] font-medium justify-center leading-[0] left-[18px] not-italic text-[#ffffff] text-[18px] text-left text-nowrap top-[25.76px] translate-y-[-50%]">
        <p className="block leading-[normal] whitespace-pre">Title</p>
      </div>
      <IconsClose24Px />
      <Button />
      <Button1 />
    </div>
  );
}