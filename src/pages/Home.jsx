import { useEffect, useState } from "react";
import Header from "../components/Header";
import CardPizza from "../components/CardPizza";
import { pizzas as localPizzas } from "../data/pizzas";

const API_URL = "http://localhost:5000/api/pizzas";

export default function Home() {
  const [pizzas, setPizzas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [usingLocalMenu, setUsingLocalMenu] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    async function loadPizzas() {
      try {
        const response = await fetch(API_URL, { signal: controller.signal });
        if (!response.ok) throw new Error(`Error HTTP ${response.status}`);
        const data = await response.json();
        const menu = Array.isArray(data) ? data : (data.pizzas ?? []);
        if (!Array.isArray(menu) || menu.length === 0) throw new Error("Menú API vacío");
        setPizzas(menu);
      } catch (error) {
        if (error.name !== "AbortError") {
          // El catálogo local permite agregar pizzas al carrito aunque el backend no esté disponible.
          setPizzas(localPizzas);
          setUsingLocalMenu(true);
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }
    loadPizzas();
    return () => controller.abort();
  }, []);

  return (
    <div>
      <Header />
      <main className="container py-4">
        <h2 className="text-center mb-4">Nuestro menú</h2>
        {loading && <p className="text-center" role="status">Cargando pizzas…</p>}
        {!loading && usingLocalMenu && <div className="alert alert-info text-center" role="status">Mostrando menú local. Puedes agregar productos al carrito sin conexión al backend.</div>}
        {!loading && pizzas.length === 0 && <p className="text-center">No hay pizzas disponibles.</p>}
        <div className="d-flex justify-content-center flex-wrap">
          {pizzas.map((pizza, index) => <CardPizza key={pizza.id ?? pizza.name ?? index} {...pizza} />)}
        </div>
      </main>
    </div>
  );
}
