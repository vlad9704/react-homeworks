import {Course, isCourseArray} from "@/types/course";

export const CATALOG_TAG = "catalog-courses";

export async function getCourses(
	policy: "no-store" | "revalidate" | "catalog" = "no-store",
): Promise<Course[]> {
	const apiUrl = process.env.COURSE_API_URL;

	if (!apiUrl) {
		throw new Error("Не задан COURSE_API_URL");
	}

	const response = await fetch(`${apiUrl}/courses`,
		policy === "no-store"
			? {cache: "no-store"}
			: policy === "catalog"
				? {cache: "force-cache", next: {tags: [CATALOG_TAG]}}
				: {next: {revalidate: 10}},
	);

	if (!response.ok) {
		throw new Error(`Ошибка сервера: HTTP ${response.status}`);
	}

	const data: unknown = await response.json();

	if (!isCourseArray(data)) {
		throw new Error("Backend вернул некорректный формат курсов");
	}

	return data;
}
