import {Course, isCourseArray} from "@/types/course";

export async function getCourses(): Promise<Course[]> {
	const apiUrl = process.env.COURSE_API_URL;

	if (!apiUrl) {
		throw new Error("Не задан COURSE_API_URL");
	}

	const response = await fetch(`${apiUrl}/courses`, {
		cache: "no-store",
	});

	if (!response.ok) {
		throw new Error(`Ошибка сервера: HTTP ${response.status}`);
	}

	const data: unknown = await response.json();

	if (!isCourseArray(data)) {
		throw new Error("Backend вернул некорректный формат курсов");
	}

	return data;
}
