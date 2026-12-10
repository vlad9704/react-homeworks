import courses from "@/data/courses.json";

const SIMULATE_COURSE_ERROR = false;

export async function getCourseById(id: string) {
	await new Promise((resolve) => setTimeout(resolve, 800));

	if (SIMULATE_COURSE_ERROR) {
		throw new Error("Искусственная ошибка загрузки курса");
	}

	return courses.find((course) => course.id === id) ?? null;
}
