import pako from "pako";

export default function compressToBase64(token) {
  const compressed = pako.deflate(token, { to: "string" });

  return btoa(compressed);
}
