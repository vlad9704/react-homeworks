import type {NextConfig} from "next";

const nextConfig: NextConfig = {
	experimental: {
		agentFeedback: true,
	},
	cacheComponents: false,
	partialPrefetching: false,
	output: "export",
	trailingSlash: true,
	basePath: process.env.NEXT_BASE_PATH || "",
	basePath: process.env.NEXT_BASE_PATH || "",
};

export default nextConfig;
