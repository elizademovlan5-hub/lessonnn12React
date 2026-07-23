import { useDispatch } from "react-redux";
import { addTicket } from "../features/tickets/ticketSlice";

function MovieCard({ movie }) {
  const dispatch = useDispatch();

  return (
    <div className="movie-card">
      <div className="movie-image">{movie.image}</div>

      <h2>{movie.title}</h2>

      <p>
        <strong>Janr:</strong> {movie.genre}
      </p>

      <p>
        <strong>Muddet:</strong> {movie.duration} dəqiqə
      </p>

      <p>
        <strong>Yas:</strong> {movie.ageLimit}+
      </p>

      <p>
        <strong>Qiymet:</strong> {movie.price} AZN
      </p>

      <button onClick={() => dispatch(addTicket(movie))}>
        Bilet al
      </button>
    </div>
  );
}

export default MovieCard;