type Props = { name: string; colorway: string; price: string };

export function ProductSummary({ name, colorway, price }: Props) {
  return (
    <header className="flex h-24 flex-col justify-center px-gutter">
      <h1 className="truncate text-2xl leading-7 font-bold">{name}</h1>
      <p className="truncate leading-6 text-muted">{colorway}</p>
      <p data-testid="price" className="leading-6 font-semibold">{price}</p>
    </header>
  );
}
