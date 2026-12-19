import {revalidateTag} from "next/cache";
import {CATALOG_TAG} from "@/lib/courses";

export const runtime = "nodejs";

// Учебный endpoint: включать только на локальном стенде.
export async function POST(request: Request) {
	const secret = process.env.REVALIDATION_SECRET;
	if (process.env.ENABLE_LOCAL_INVALIDATION !== "1" || !secret) {
		return Response.json({error: "Invalidation disabled"}, {status: 403});
	}
	if (request.headers.get("authorization") !== `Bearer ${secret}`) {
		return Response.json({error: "Unauthorized"}, {status: 401});
	}
	// В Route Handler updateTag недоступен. Следующее чтение ждёт свежий ответ.
	revalidateTag(CATALOG_TAG, {expire: 0});
	return Response.json({revalidated: true, tag: CATALOG_TAG});
}
