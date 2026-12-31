/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    // Keep existing passkeys, push subscriptions and private offer URLs on their original host.
    return ["/", "/polityka-prywatnosci", "/sitemap.xml"].map((source) => ({
      source,
      has: [{ type: "host", value: "v0-electrician-website-design-flame\\.vercel\\.app" }],
      destination: "https://mpeinstalacje.pl" + source,
      permanent: true,
    }))
  },
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 2592000, // 30 dni — obrazy marketingowe rzadko się zmieniają
  },
}

export default nextConfig
