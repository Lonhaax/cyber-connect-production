export default function Ticker() {
  const items = [
    'NETWORK SECURE', 'ALL NODES ACTIVE', 'ENCRYPTION ENABLED',
    'FIREWALL STATUS: OPTIMAL', 'UPTIME: 99.97%', 'THREAT LEVEL: MINIMAL',
    'LAST SYNC: 0.3ms AGO',
  ];

  // Duplicate for seamless loop
  const doubled = [...items, ...items];

  return (
    <div className="overflow-hidden bg-cyber-bg2 border-y border-cyber-cyan/10 py-3">
      <div className="ticker-animate flex gap-12 w-max">
        {doubled.map((item, i) => (
          <span key={i} className="font-mono text-[0.78rem] text-cyber-cyan tracking-widest opacity-85 whitespace-nowrap">
            {i % items.length === items.length - 1 ? (
              <>{item} <span className="text-cyber-magenta mx-4">◆</span></>
            ) : (
              <>{item} <span className="text-cyber-magenta mx-4">◆</span></>
            )}
          </span>
        ))}
      </div>
    </div>
  );
}
