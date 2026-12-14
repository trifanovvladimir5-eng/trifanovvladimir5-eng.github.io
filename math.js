export const centers = [
  [53.21, 63.62],
  [53.28, 69.38],
  [54.87, 69.15],
  [52.29, 76.97],
  [49.8, 73.1],
  [50.28, 57.17],
  [49.95, 82.61],
  [45.01, 78.38],
  [42.9, 71.37],
  [43.3, 68.27],
  [44.85, 65.5],
  [51.23, 51.37],
  [47.11, 51.9],
  [43.65, 51.16],
  [50.41, 80.23],
  [47.8, 67.71],
  [43.86, 77.06],
  [51.17, 71.43],
  [43.24, 76.89],
  [42.32, 69.59],
];
export function km(a, b) {
  const [u, v] = centers[a],
    [x, y] = centers[b],
    r = Math.PI / 180;
  return Math.round(
    12742 *
      Math.asin(
        Math.sqrt(
          Math.sin(((x - u) * r) / 2) ** 2 +
            Math.cos(u * r) *
              Math.cos(x * r) *
              Math.sin(((y - v) * r) / 2) ** 2,
        ),
      ),
  );
}
export function spread({
  qty,
  buy,
  sell,
  loss = 0,
  transport = 0,
  storage = 0,
  tax = 0,
  commission = 0,
  finance = 0,
  days = 1,
}) {
  if (
    ![
      qty,
      buy,
      sell,
      loss,
      transport,
      storage,
      tax,
      commission,
      finance,
      days,
    ].every((x) => Number.isFinite(x) && x >= 0) ||
    qty === 0 ||
    loss >= 100 ||
    !Number.isInteger(days) ||
    days <= 0
  )
    return null;
  const volume = qty * (1 - loss / 100),
    purchase = buy * qty,
    extras = transport + storage + tax + commission + finance,
    cost = purchase + extras,
    revenue = volume * sell,
    profit = revenue - cost;
  return {
    purchase,
    revenue,
    cost,
    profit,
    spread: cost ? (100 * profit) / cost : null,
    breakEven: cost / volume,
    maxBuy: (revenue - extras) / qty,
    gross: (sell - buy) * qty,
    days,
    volume,
  };
}
export function pairs(lots) {
  const normalize = (x) =>
    x.trim().toLowerCase().replaceAll("ё", "е").replace(/\s+/g, " ");
  return lots
    .filter((x) => x.side === "ask" && x.stage === "live")
    .flatMap((a) =>
      lots
        .filter(
          (b) =>
            b.side === "bid" &&
            b.stage === "live" &&
            a.demo === b.demo &&
            a.category === b.category &&
            normalize(a.name) === normalize(b.name) &&
            a.unit === b.unit &&
            normalize(a.quality) === normalize(b.quality) &&
            Math.min(a.available ?? a.qty, b.available ?? b.qty) >=
              Math.max(a.min, b.min),
        )
        .map((b) => {
          const qty = Math.min(a.available ?? a.qty, b.available ?? b.qty),
            distance = km(a.region, b.region);
          const cost = spread({
            qty,
            buy: a.price,
            sell: b.price,
            transport: a.delivery * qty,
          });
          return {
            a,
            b,
            qty,
            distance,
            ...cost,
            aligned:
              a.quality &&
              normalize(a.conditions) === normalize(b.conditions) &&
              a.updated.slice(0, 10) === b.updated.slice(0, 10),
          };
        }),
    );
}
