/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
};

// Sandbox preview only: let Next serve dev assets/HMR to the proxied preview origin.
// Enabled solely when BASE44_PREVIEW_MODE is exactly "1"; otherwise unchanged.
if (process.env.BASE44_PREVIEW_MODE === '1' && process.env.BASE44_PUBLIC_HOST_SUFFIX) {
  nextConfig.allowedDevOrigins = ['3000-' + process.env.BASE44_PUBLIC_HOST_SUFFIX];
}

export default nextConfig;
