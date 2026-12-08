import type {NextConfig} from "next";

const nextConfig: NextConfig = {
	/* config options here */
	experimental: {
		agentFeedback: true,
	},
	cacheComponents: true,
	partialPrefetching: true,
	output: "export",
	trailingSlash: true,
	basePath: process.env.NEXT_BASE_PATH || "",
	assetPrefix: process.env.NEXT_BASE_PATH || "",
};

export default nextConfig;
