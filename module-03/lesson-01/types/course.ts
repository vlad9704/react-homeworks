export type Course = {
	id: string;
	title: string;
	category: "frontend" | "fullstack" | "quality";
	seats: number;
	version: number;
};

export function isCourseArray(data: unknown): data is Course[] {
	return (
		Array.isArray(data) &&
		data.every((item: unknown) => {
			if (typeof item !== "object" || item === null) {
				return false;
			}

			const course = item as Record<string, unknown>;

			return (
				typeof course.id === "string" &&
				typeof course.title === "string" &&
				["frontend", "fullstack", "quality"].includes(
					course.category as string
				) &&
				Number.isInteger(course.seats) &&
				(course.seats as number) >= 0 &&
				Number.isInteger(course.version) &&
				(course.version as number) >= 1
			);
		})
	);
}
