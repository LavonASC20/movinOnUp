import type { NextConfig } from 'next';

import * as path from 'path';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  trailingSlash: true,
  turbopack: {
    root: path.join(__dirname)
  }
};

export default nextConfig;
