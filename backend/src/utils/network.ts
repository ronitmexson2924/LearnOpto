/** Small, runtime-independent replacements for node:net / node:dns used by the link checker. */

const IPV4 = /^(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}$/;

export const isIP = (value: string): 0 | 4 | 6 => {
  if (IPV4.test(value)) return 4;
  if (value.includes(":") && /^[0-9a-f:.]+$/i.test(value)) {
    try {
      new URL(`http://[${value}]/`);
      return 6;
    } catch {
      return 0;
    }
  }
  return 0;
};

type DohAnswer = { Answer?: { type: number; data: string }[] };
const dnsCache = new Map<string, { expires: number; addresses: string[] }>();

const lookup = async (hostname: string): Promise<string[]> => {
  const cached = dnsCache.get(hostname);
  if (cached && cached.expires > Date.now()) return cached.addresses;

  const query = async (type: "A" | "AAAA"): Promise<string[]> => {
    const url = `https://cloudflare-dns.com/dns-query?name=${encodeURIComponent(hostname)}&type=${type}`;
    const res = await fetch(url, { headers: { accept: "application/dns-json" } });
    if (!res.ok) throw new Error(`DoH ${res.status}`);
    const body = (await res.json()) as DohAnswer;
    return (body.Answer ?? []).filter((a) => a.type === 1 || a.type === 28).map((a) => a.data);
  };

  const [a, aaaa] = await Promise.all([query("A"), query("AAAA").catch(() => [])]);
  const addresses = [...a, ...aaaa];
  if (dnsCache.size > 500) dnsCache.clear();
  dnsCache.set(hostname, { expires: Date.now() + 5 * 60 * 1000, addresses });
  return addresses;
};

/** True when the hostname resolves and every address passes `isPublic`. Fails closed. */
export const resolvesToPublicAddresses = async (
  hostname: string,
  isPublic: (address: string) => boolean
): Promise<boolean> => {
  try {
    const addresses = await lookup(hostname);
    return addresses.length > 0 && addresses.every(isPublic);
  } catch {
    return false;
  }
};
