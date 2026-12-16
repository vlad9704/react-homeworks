import Link from "next/link";
import {connection} from "next/server";
import {getCourses} from "@/lib/courses";

export default async function CacheComparison({policy}: {
	policy: "no-store" | "revalidate";
}) {
	// Рендерим при каждом запросе, чтобы сравнивать именно кэш данных fetch.
	await connection();
	const courses = await getCourses(policy);

	return (
		<section>
			<h1>Политика кэша: {policy === "no-store" ? "no-store" : "revalidate: 10 секунд"}</h1>
			<nav>
				<Link href="/cache-comparison/no-store/" prefetch={false}>Без кэша</Link>
				{" | "}
				<Link href="/cache-comparison/revalidate/" prefetch={false}>Кэш на 10 секунд</Link>
			</nav>
			<ul>
				{courses.map((course) => (
					<li key={course.id}>
						<span data-course-id={course.id}>{course.title}</span>
						{" — версия "}{course.version}
					</li>
				))}
			</ul>
		</section>
	);
}
