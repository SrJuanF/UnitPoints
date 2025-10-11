/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  webpack: (config, { isServer }) => {
    // Fallback for Node.js modules in browser
    config.resolve.fallback = {
      ...config.resolve.fallback,
      fs: false,
      net: false,
      tls: false,
      crypto: false,
    };

    // Handle React Native async-storage dependency
    config.resolve.alias = {
      ...config.resolve.alias,
      "@react-native-async-storage/async-storage": false,
    };

    // Ignore React Native specific modules
    config.externals = config.externals || [];
    if (!isServer) {
      config.externals.push({
        "@react-native-async-storage/async-storage": "false",
      });
    }

    return config;
  },
  async headers() {
    const isDev = process.env.NODE_ENV === "development";

    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "Content-Security-Policy",
            value: [
              "default-src 'self'",
              // unsafe-eval necesario para Next.js, Wagmi, Viem y otras librerías web3
              // unsafe-inline necesario para estilos dinámicos y scripts de Next.js
              `script-src 'self' 'unsafe-inline' 'unsafe-eval' blob: https://auth.privy.io https://api.privy.io https://*.privy.io https://verify.walletconnect.com https://verify.walletconnect.org ${
                isDev ? "'unsafe-eval'" : ""
              }`,
              "style-src 'self' 'unsafe-inline' blob: https://fonts.googleapis.com",
              "img-src 'self' data: blob: https: http:",
              "font-src 'self' data: https://fonts.gstatic.com",
              // Permitir conexiones a blockchain RPC, Privy, WalletConnect
              "connect-src 'self' https: wss: ws: http://localhost:* https://auth.privy.io https://api.privy.io https://*.privy.io https://*.walletconnect.com https://*.walletconnect.org https://*.infura.io https://*.alchemy.com https://*.parity.io https://passet-hub-testnet.parity-testnet.parity.io",
              // Permitir iframes de Privy y WalletConnect para autenticación
              "frame-src 'self' https://auth.privy.io https://verify.walletconnect.com https://verify.walletconnect.org https://*.walletconnect.com",
              "worker-src 'self' blob:",
              "child-src 'self' blob:",
              "object-src 'none'",
              "base-uri 'self'",
              "form-action 'self'",
              "frame-ancestors 'self'",
              isDev ? "upgrade-insecure-requests;" : "",
            ]
              .filter(Boolean)
              .join("; "),
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN",
          },
          {
            key: "X-XSS-Protection",
            value: "1; mode=block",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
