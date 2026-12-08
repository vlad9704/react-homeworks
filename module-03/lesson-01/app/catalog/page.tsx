import courses from "@/data/courses.json";

export default function CatalogPage() {
	return (
		<div>
			{courses.map((course) => (
				<article key={course.id}>
					<h2>{course.title}</h2>
					<p>Категория: {course.category}</p>
					<p>Свободных мест: {course.seats}</p>
				</article>
			))}
		</div>
	);
}