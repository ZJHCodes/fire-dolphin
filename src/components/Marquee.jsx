const CLIENTS = [
  'Magma Studios', 'Tidepool', 'Ember Brewing', 'Northlight Pods',
  'Coastline Capital', 'Flint Records', 'Atlas Bikes', 'Sablefish',
  'Undercurrent', 'Warmwave',
]

export function Marquee() {
  const items = [...CLIENTS, ...CLIENTS]
  return (
    <div className="overflow-hidden py-7 border-t border-b border-fd-border bg-fd-bg-elevated">
      <div className="flex gap-14 animate-marquee whitespace-nowrap w-max">
        {items.map((client, i) => (
          <div key={i} className="inline-flex items-center gap-4 font-display text-[20px] font-medium tracking-[-0.01em] text-fd-fg2">
            <span className="w-[3px] h-[3px] rounded-full bg-current opacity-40 inline-block" />
            {client}
          </div>
        ))}
      </div>
    </div>
  )
}
