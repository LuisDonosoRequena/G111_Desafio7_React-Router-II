import { useCart } from "../context/CartContext";
import { useUser } from "../context/UserContext";

export default function Cart() {
  const { cart, total, increaseQuantity, decreaseQuantity, removeFromCart } = useCart();
  const { token } = useUser();

  return (
    <main className="container cart-container py-5">
      <h1 className="text-center mb-4">🛒 Carrito de compras</h1>
      <section className="cart-panel">
        {cart.length === 0 ? (
          <p className="text-center text-muted py-4 mb-0">Tu carrito está vacío.</p>
        ) : cart.map((pizza) => (
          <article className="cart-item" key={pizza.id}>
            <img src={pizza.img || pizza.image} alt={`Pizza ${pizza.name}`} className="cart-item-image" />
            <div className="cart-item-info">
              <h2>{pizza.name}</h2>
              <p className="mb-1">${Number(pizza.price).toLocaleString("es-CL")} c/u</p>
              <strong>Subtotal: ${(Number(pizza.price) * pizza.quantity).toLocaleString("es-CL")}</strong>
            </div>
            <div className="quantity-controls" aria-label={`Cantidad de ${pizza.name}`}>
              <button type="button" className="btn btn-outline-danger" onClick={() => decreaseQuantity(pizza.id)} aria-label={`Quitar una ${pizza.name}`}>−</button>
              <span>{pizza.quantity}</span>
              <button type="button" className="btn btn-outline-primary" onClick={() => increaseQuantity(pizza.id)} aria-label={`Añadir una ${pizza.name}`}>+</button>
              <button type="button" className="btn btn-outline-secondary" onClick={() => removeFromCart(pizza.id)} aria-label={`Eliminar ${pizza.name} del carrito`}>Eliminar</button>
            </div>
          </article>
        ))}
        <div className="cart-total">
          <h2>Total: ${total.toLocaleString("es-CL")}</h2>
          <button type="button" className="btn btn-success btn-lg" disabled={!token || cart.length === 0}>Pagar</button>
        </div>
      </section>
    </main>
  );
}
