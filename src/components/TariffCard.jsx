export default function TariffCard({ title, price, unit, description, popular = false }) {
  return (
    <article className={popular ? "card card--popular" : "card"}>
      {popular && <span className="badge">Популярный</span>}
      <h3>{title}</h3>
      <p className="price">{price.toLocaleString("ru-RU")} сум <small>{unit}</small></p>
      <p>{description}</p>
    </article>
  );
}
