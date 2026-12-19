import {getCourses} from "@/lib/courses";
import {cookies, headers} from "next/headers";

export async function getCourseById(id: string) {
	await new Promise((resolve) => setTimeout(resolve, 800));

	const [cookieStore, requestHeaders] = await Promise.all([cookies(), headers()]);
	const hostname = requestHeaders.get("host")?.split(":")[0];
	const simulateError =
		(hostname === "localhost" || hostname === "127.0.0.1") &&
		cookieStore.get("simulate-course-error")?.value === "1";

	if (simulateError) {
		throw new Error("Искусственная ошибка загрузки курса");
	}

	const courses = await getCourses("catalog");
	return courses.find((course) => course.id === id) ?? null;
}
