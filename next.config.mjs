/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Serve images straight from /public instead of Vercel's image optimizer.
    // Avoids OPTIMIZED_IMAGE_REQUEST_PAYMENT_REQUIRED (402) once the Hobby-plan
    // image-optimization quota is exhausted.
    unoptimized: true,
  },
};

export default nextConfig;
