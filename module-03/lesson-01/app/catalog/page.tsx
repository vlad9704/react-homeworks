import courses from "@/data/courses.json";
import Link from "next/link";

export default function CatalogPage() {
	return (
		<div>
			{courses.map((course) => (
				<article key={course.id}>
					<h2>
						<Link href={`/catalog/${course.id}`}>{course.title}</Link>
					</h2>
					<p>Категория: {course.category}</p>
					<p>Свободных мест: {course.seats}</p>
				</article>
			))}
		</div>
	);
}