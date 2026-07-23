import { useState } from "react";
import { useDispatch } from "react-redux";
import { applyPromoCode } from "../features/tickets/ticketSlice";

function PromoCode() {
  const [code, setCode] = useState("");
  const dispatch = useDispatch();

  const handlePromo = () => {
    dispatch(applyPromoCode(code));
    setCode("");
  };

  return (
    <div className="promo-code">
      <h2>Promo kod</h2>

      <input
        type="text"
        placeholder="Promo kodu daxil ed"
        value={code}
        onChange={(e) => setCode(e.target.value)}
      />

      <button onClick={handlePromo}>
        Tetbiq et
      </button>
    </div>
  );
}

export default PromoCode;