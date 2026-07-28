import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Next's built-in Image Optimization API requires the `sharp` native
    // binary (an optionalDependency of `next`). Cloudflare Workers runs on
    // V8 isolates with no support for native Node addons, so `sharp` cannot
    // execute there. Without this flag, every <Image> request falls through
    // to on-demand server-side resizing, which is what produced the
    // Cloudflare 1102 "Worker exceeded resource limits" errors on the
    // heaviest photos. All images are pre-optimized to compressed WebP at
    // sane dimensions instead (see scripts/optimize-hero-images.mjs and
    // docs/CLIENT-DEMO-STABILITY.md), so disabling runtime optimization only
    // means "serve the static file as-is" — no quality loss, zero per-request
    // compute.
    unoptimized: true,
  },
};

export default nextConfig;

import('@opennextjs/cloudflare').then(m => m.initOpenNextCloudflareForDev());
