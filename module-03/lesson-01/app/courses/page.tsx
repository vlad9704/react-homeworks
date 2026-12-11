import {redirect} from "next/navigation";

type Props = {
	searchParams: Promise<{
		returnTo?: string;
	}>;
};

export default async function Page({searchParams}: Props) {
	const {returnTo} = await searchParams;

	const isSafePath =
		typeof returnTo === "string" &&
		returnTo.startsWith("/") &&
		!returnTo.startsWith("//") &&
		!returnTo.includes("\\");

	redirect(isSafePath ? returnTo : "/catalog");
}
