/** @type {import('next').NextConfig} */
const BLOG = "https://bioaddlab-cms.vercel.app/hosted/kyungah-portfolio.vercel.app";

const nextConfig = {
  // /blog는 바이오애드랩 CMS 블로그(호스팅형 하위 경로)로 넘깁니다.
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/blog", destination: BLOG },
        { source: "/blog/:path*", destination: `${BLOG}/:path*` },
      ],
    };
  },
};

export default nextConfig;
