import { IoSwapHorizontal } from "react-icons/io5";

const SwapButton = ({ onClick }) => {
  return (
    <button
      onClick={onClick}
      className="p-3 bg-gradient-to-r from-primary to-accent text-white rounded-full shadow-lg hover:brightness-110 hover:rotate-180 active:scale-90 transition-all duration-300"
      aria-label="Swap units"
    >
      <IoSwapHorizontal/>
    </button>
  );
};

export default SwapButton;
