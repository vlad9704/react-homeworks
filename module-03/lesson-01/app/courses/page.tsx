import {redirect} from "next/navigation";

type Props = {
	searchParams: Promise<{
		returnTo?: string | string[];
	}>;
};

const BASE_URL = "https://local.example";

function getSafeRedirect(returnTo?: string | string[]): string {
	if (
		typeof returnTo !== "string" ||
		!returnTo.startsWith("/")
	) {
		return "/catalog";
	}

	// Отклоняем управляющие символы и их URL-кодированные варианты
	if (
		/[\u0000-\u001F\u007F]/.test(returnTo) ||
		/%(?:0[0-9a-f]|1[0-9a-f]|7f)/i.test(returnTo)
	) {
		return "/catalog";
	}

	try {
		const base = new URL(BASE_URL);
		const url = new URL(returnTo, base);

		// Проверяем, что адрес остался локальным
		if (url.origin !== base.origin) {
			return "/catalog";
		}

		// Проверяем pathname после нормализации URL
		if (url.pathname.startsWith("//")) {
			return "/catalog";
		}

		return `${url.pathname}${url.search}${url.hash}`;
	} catch {
		return "/catalog";
	}
}

export default async function Page({searchParams}: Props) {
	const {returnTo} = await searchParams;

	redirect(getSafeRedirect(returnTo));
}
