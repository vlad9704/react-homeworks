import type {NextConfig} from "next";

const nextConfig: NextConfig = {
	experimental: {
		agentFeedback: true,
	},
	cacheComponents: false,
	partialPrefetching: false,
	trailingSlash: true,
	basePath: process.env.NEXT_BASE_PATH || "",
};

export default nextConfig;
