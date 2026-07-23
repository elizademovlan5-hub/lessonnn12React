import Header from "./components/Header";
import MovieList from "./components/MovieList";
import TicketCart from "./components/TicketCart";
import PromoCode from "./components/PromoCode";
import OrderSummary from "./components/OrderSummary";

function App() {
  return (
    <div className="container">
      <Header />

      <div className="content">
        <MovieList />

        <div className="right">
          <TicketCart />
          <PromoCode />
          <OrderSummary />
        </div>
      </div>
    </div>
  );
}

export default App;