import { HOME } from '../content/site';
import { Marquee } from './motion';

/** Scrolling strip of client names/logos from content/site.js → HOME.clients */
export function ClientStrip() {
  if (!HOME.clients?.length) return null;
  return (
    <Marquee speed={32}>
      {HOME.clients.map((client) => (
        <div
          key={client.name}
          className="flex items-center gap-2.5 text-neutral-400 hover:text-neutral-800 transition-colors"
        >
          {client.logo ? (
            <img
              src={client.logo}
              alt={client.name}
              className="h-7 w-auto max-w-[140px] object-contain grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition"
            />
          ) : (
            <>
              <span
                aria-hidden="true"
                className="inline-flex items-center justify-center w-6 h-6 rounded-md bg-neutral-300/60 text-[10px] font-bold text-neutral-600"
              >
                {client.name
                  .split(/\s+/)
                  .slice(0, 2)
                  .map((w) => w[0])
                  .join('')}
              </span>
              <span className="font-display font-bold tracking-tight text-sm whitespace-nowrap">
                {client.name}
              </span>
            </>
          )}
        </div>
      ))}
    </Marquee>
  );
}
