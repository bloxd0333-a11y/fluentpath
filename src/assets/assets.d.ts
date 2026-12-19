// Next.js imports images as { src, width, height }; the Vite web build imports them as a URL string.
declare module "@/assets/*" {
  const asset: string | { src: string };
  export default asset;
}
