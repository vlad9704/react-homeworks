import courses from "@/data/courses.json";
import Link from "next/link";
import FavoriteButton from "@/components/FavoriteButton";

type Props = {
	searchParams: Promise<{
		category?: string;
		page?: string;
		sort?: string;
	}>;
};

export default async function CatalogPage({searchParams}: Props) {
	const {category, ...otherParams} = await searchParams;
	const resetParams = new URLSearchParams();

	Object.entries(otherParams).forEach(([key, value]) => {
		if (value !== undefined) {
			resetParams.set(key, value);
		}
	});

	const resetUrl = resetParams.toString();

	const filteredCourses = category
		? courses.filter((item) => item.category === category)
		: courses;

	return (
		<div>
			<ul>
				{[...new Set(courses.map((item) => item.category))].map((category) => {
					const params = new URLSearchParams(resetUrl);
					params.set("category", category);

					return (
						<li key={category}>
							<Link href={`/catalog?${params.toString()}`}>
								{category}
							</Link>
						</li>
					);
				})}

				<li>
					<Link href={`/catalog?category=system-design`}>
						Демонстрация пустого результата
					</Link>
				</li>

				<li>
					<Link href={`/catalog${resetUrl ? `?${resetUrl}` : ""}`}>
						Сбросить фильтр
					</Link>
				</li>
			</ul>

			{filteredCourses.length > 0 ? (
				filteredCourses.map((course) => (
					<article key={course.id}>
						<h2>
							<Link href={`/catalog/${course.id}`}>
								{course.title}
							</Link>
						</h2>
						<p>Категория: {course.category}</p>
						<p>Свободных мест: {course.seats}</p>
						<FavoriteButton
							id={course.id}
							title={course.title}
						/>
					</article>
				))
			) : (
				<p>Курсов не найдено</p>
			)}
		</div>
	);
}