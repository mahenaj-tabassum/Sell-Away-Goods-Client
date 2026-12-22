export default function DetailList({
  items,
}: {
  items: [string, React.ReactNode][];
}) {
  return (
    <dl className="divide-y rounded-xl border text-sm">
      {items.map(([k, v]) => (
        <div key={k} className="flex justify-between gap-4 px-4 py-2.5">
          <dt className="shrink-0 text-muted-foreground">{k}</dt>
          <dd className="min-w-0 text-right font-medium wrap-break-word">
            {v}
          </dd>
        </div>
      ))}
    </dl>
  );
}
