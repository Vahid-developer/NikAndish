
type WaveDividerProps = {
  fill: string;
};

function WaveDivider({ fill }: WaveDividerProps) {
  return (
    <div className="pointer-events-none absolute bottom-0 left-0 z-20 h-10 w-full md:h-12">
      <svg
        className="block h-full w-full"
        viewBox="0 0 1440 60"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M0 25 C240 42 420 12 700 28 C980 44 1190 12 1440 25 L1440 60 L0 60 Z"
          fill={fill}
        />
      </svg>
    </div>
  );
}

export default WaveDivider;
