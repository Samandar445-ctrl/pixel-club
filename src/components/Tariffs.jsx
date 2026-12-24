import TariffCard from "./TariffCard.jsx";
import { tariffs } from "../data.js";

export default function Tariffs() {
  return (
    <section id="tariffs" className="tariffs">
      <h2>Тарифы</h2>
      <div className="grid">
        {tariffs.map(({ id, ...tariff }) => (
          <TariffCard key={id} {...tariff} />
        ))}
      </div>
    </section>
  );
}
