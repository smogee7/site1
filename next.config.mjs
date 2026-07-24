/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // Картинки лежат локально и уже сжаты — оптимизатор не нужен,
    // зато не требуется sharp и сборка работает где угодно.
    unoptimized: true,
  },
};

export default nextConfig;
