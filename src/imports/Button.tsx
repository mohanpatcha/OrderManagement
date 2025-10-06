import svgPaths from "./svg-halh0mhyb9";

function Icon() {
  return (
    <div className="relative shrink-0 size-5" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path clipRule="evenodd" d={svgPaths.p7293980} fill="var(--fill-0, #65B230)" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Badges() {
  return (
    <div className="bg-[#ced4da] box-border content-stretch flex gap-2 items-start justify-start px-2 py-1 relative rounded-[4px] shrink-0" data-name="Badges">
      <div className="font-['Inter:Semi_Bold',_sans-serif] font-semibold leading-[0] not-italic relative shrink-0 text-[10px] text-black text-center text-nowrap">
        <p className="leading-[normal] whitespace-pre">2</p>
      </div>
    </div>
  );
}

function Content() {
  return (
    <div className="content-stretch flex gap-1 items-center justify-start relative shrink-0" data-name="Content">
      <Icon />
      <div className="flex flex-col font-['Roboto:Medium',_sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#65b230] text-[14px] text-center text-nowrap uppercase" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[20px] whitespace-pre">Filter</p>
      </div>
      <Badges />
    </div>
  );
}

export default function Button() {
  return (
    <div className="relative rounded-[30px] size-full" data-name="Button">
      <div aria-hidden="true" className="absolute border border-[#65b230] border-solid inset-0 pointer-events-none rounded-[30px]" />
      <div className="flex flex-row items-center justify-center relative size-full">
        <div className="box-border content-stretch flex items-center justify-center px-4 py-2.5 relative size-full">
          <Content />
        </div>
      </div>
    </div>
  );
}