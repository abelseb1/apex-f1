const artwork = new Set<string>(JSON.parse(process.env.NEXT_PUBLIC_APEX_ARTWORK ?? "[]"));

export function hasArtwork(path?: string): path is string {
  return Boolean(path && artwork.has(path));
}
