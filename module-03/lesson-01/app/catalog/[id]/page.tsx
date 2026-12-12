import Link from "next/link";
import {notFound} from "next/navigation";
import {getCourseById} from "./loader";

export async function generateMetadata({params}: {
	params: Promise<{ id: string }>;
}) {
	const {id} = await params;
	const course = await getCourseById(id);

	if (!course) {
		notFound();
	}

	return {
		title: course.title
	};
}

export default async function CoursePage({
	params,
}: {
	params: Promise<{ id: string }>;
}) {
	const {id} = await params;
	const course = await getCourseById(id);

	if (!course) {
		notFound();
	}

	return (
		<article>
			<h2>{course.title}</h2>
			<p>Категория: {course.category}</p>
			<p>Свободных мест: {course.seats}</p>
			<Link href="/catalog">Вернуться к каталогу</Link>
		</article>
	);
}
