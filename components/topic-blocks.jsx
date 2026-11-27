export function Blocks({ blocks }) {
  return (
    <div className="space-y-5 text-[17px] leading-relaxed text-foreground/85">
      {blocks.map((b, i) => {
        switch (b.kind) {
          case "p": return <p key={i}>{b.text}</p>;
          case "h": return <h3 key={i} className="font-display text-xl font-bold text-foreground pt-3">{b.text}</h3>;
          case "quote": return <blockquote key={i} className="border-l-4 border-[hsl(var(--accent))] pl-5 italic text-foreground/75">{b.text}</blockquote>;
          case "ol": return (
            <ol key={i} className="space-y-3">
              {b.items.map((it, j) => (
                <li key={j} className="flex gap-4"><span className="font-semibold text-primary shrink-0 w-6">{j + 1}.</span><span>{it}</span></li>
              ))}
            </ol>
          );
          case "ul": return (
            <ul key={i} className="space-y-2.5">
              {b.items.map((it, j) => <li key={j} className="flex gap-3"><span className="mt-[10px] h-1.5 w-3 shrink-0 bg-[hsl(var(--chart-2))] rounded-full" /><span>{it}</span></li>)}
            </ul>
          );
          case "table": return (
            <div key={i} className="overflow-x-auto rounded-xl border border-border bg-card">
              <table className="w-full text-left text-[15px] min-w-[520px]">
                <thead className="bg-[hsl(212_58%_14%)] text-background"><tr>{b.head.map((h) => <th key={h} className="px-4 py-3 font-semibold">{h}</th>)}</tr></thead>
                <tbody>{b.rows.map((r, j) => <tr key={j} className="border-t border-border">{r.map((c, k) => <td key={k} className="px-4 py-3 align-top h-12">{c}</td>)}</tr>)}</tbody>
              </table>
            </div>
          );
        }
      })}
    </div>
  );
}
