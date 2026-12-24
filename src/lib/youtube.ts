/** Recent uploads from a channel's public feed. No API key or account is needed. */
export interface ChannelVideo {
  id: string;
  title: string;
  published: string;
}

export const isChannelId = (value: string) => /^UC[\w-]{22}$/.test(value);

/** A channel's "uploads" playlist shares its id, with UU in place of UC. */
export const uploadsPlaylistId = (channelId: string) => `UU${channelId.slice(2)}`;

const entities: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'" };
const decode = (text: string) =>
  text.replace(/&(#x?[\da-f]+|\w+);/gi, (match, code: string) => {
    if (code[0] !== "#") return entities[code] ?? match;
    const n = code[1] === "x" || code[1] === "X" ? parseInt(code.slice(2), 16) : Number(code.slice(1));
    return n <= 0x10ffff ? String.fromCodePoint(n) : match;
  });

export function parseFeed(xml: string, limit = 4): ChannelVideo[] {
  const videos: ChannelVideo[] = [];
  for (const [, entry = ""] of xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)) {
    const id = entry.match(/<yt:videoId>([\w-]{11})<\/yt:videoId>/)?.[1];
    const title = entry.match(/<title>([\s\S]*?)<\/title>/)?.[1];
    if (id && title) videos.push({ id, title: decode(title.trim()), published: entry.match(/<published>(.*?)<\/published>/)?.[1] ?? "" });
    if (videos.length === limit) break;
  }
  return videos;
}
