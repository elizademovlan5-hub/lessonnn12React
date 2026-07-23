import { useSelector, useDispatch } from "react-redux";
import { clearTickets } from "../features/tickets/ticketSlice";
import TicketItem from "./TicketItem";

function TicketCart() {
  const dispatch = useDispatch();

  const tickets = useSelector((state) => state.tickets.tickets);

  return (
    <div className="ticket-cart">
      <h2>Sebet</h2>

      {tickets.length === 0 ? (
        <p>Sebet bosdur</p>
      ) : (
        <>
          {tickets.map((ticket) => (
            <TicketItem key={ticket.id} ticket={ticket} />
          ))}

          <button
            className="clear-btn"
            onClick={() => dispatch(clearTickets())}
          >
            Sebeti temizle
          </button>
        </>
      )}
    </div>
  );
}

export default TicketCart;