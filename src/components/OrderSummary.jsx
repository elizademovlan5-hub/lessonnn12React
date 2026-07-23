import { useSelector, useDispatch } from "react-redux";
import { clearTickets } from "../features/tickets/ticketSlice";

function OrderSummary() {
  const dispatch = useDispatch();

  const tickets = useSelector((state) => state.tickets.tickets);
  const discount = useSelector((state) => state.tickets.discount);

  const totalTicketCount = tickets.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const subtotal = tickets.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const discountAmount = (subtotal * discount) / 100;

  const finalPrice = subtotal - discountAmount;

  const handleOrder = () => {
    if (tickets.length === 0) {
      alert("Sebet bosdur.");
      return;
    }

    alert(
      `Sifaris tamamlandi!\n\nBilet sayi: ${totalTicketCount}\nYekun odenis: ${finalPrice.toFixed(
        2
      )} AZN`
    );

    dispatch(clearTickets());
  };

  return (
    <div className="order-summary">
      <h2>Sifaris yeri</h2>

      <p>Umumi bilet sayi: {totalTicketCount}</p>

      <p>Ara cem: {subtotal.toFixed(2)} AZN</p>

      <p>Endirim: {discountAmount.toFixed(2)} AZN</p>

      <h3>Yekun: {finalPrice.toFixed(2)} AZN</h3>

      <button onClick={handleOrder}>
        SAifarisi tamamla
      </button>
    </div>
  );
}

export default OrderSummary;