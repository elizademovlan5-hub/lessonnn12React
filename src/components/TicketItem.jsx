import { useDispatch } from "react-redux";
import {
  increaseQuantity,
  decreaseQuantity,
  removeTicket,
} from "../features/tickets/ticketSlice";

function TicketItem({ ticket }) {
  const dispatch = useDispatch();

  return (
    <div className="ticket-item">
      <div>
        <h3>
          {ticket.image} {ticket.title}
        </h3>

        <p>{ticket.price} </p>

        <p>
          Cemi: {ticket.price * ticket.quantity} AZN
        </p>
      </div>

      <div className="buttons">
        <button
          onClick={() => dispatch(decreaseQuantity(ticket.id))}
        >
          -
        </button>

        <span>{ticket.quantity}</span>

        <button
          onClick={() => dispatch(increaseQuantity(ticket.id))}
        >
          +
        </button>

        <button
          className="remove-btn"
          onClick={() => dispatch(removeTicket(ticket.id))}
        >
          Sil
        </button>
      </div>
    </div>
  );
}

export default TicketItem;