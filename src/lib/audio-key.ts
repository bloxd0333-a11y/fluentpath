// Name of the recorded audio file for a text. The generator (scripts/audio) and the
// player (speech.ts) both use it, so changing it means regenerating every file.

/** 53-bit string hash (cyrb53) in base 36. */
export function audioKey(text: string): string {
  let a = 0xdeadbeef;
  let b = 0x41c6ce57;
  for (let i = 0; i < text.length; i++) {
    const c = text.charCodeAt(i);
    a = Math.imul(a ^ c, 2654435761);
    b = Math.imul(b ^ c, 1597334677);
  }
  a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909);
  b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909);
  return (4294967296 * (2097151 & b) + (a >>> 0)).toString(36).padStart(11, "0");
}

/** Path below the audio folder, e.g. "3k/03k9….mp3". Files are spread over folders by their last two characters. */
export function audioPath(text: string): string {
  const k = audioKey(text);
  return `${k.slice(-2)}/${k}.mp3`;
}
