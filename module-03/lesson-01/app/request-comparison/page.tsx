import Link from "next/link";
import {loadComparison} from "./loader";

export default async function RequestComparisonPage({searchParams}: {
	searchParams: Promise<{ variant?: string; failure?: string }>;
}) {
	const params = await searchParams;
	const variant = params.variant === "sequential" ? "sequential" : "parallel";
	const failure = params.failure === "list" || params.failure === "detail" ? params.failure : undefined;
	const {courses, course, events, elapsed} = await loadComparison(variant, failure);

	return <main>
		<h1>Сравнение запросов</h1>
		<p>Вариант: {variant === "parallel" ? "параллельный" : "последовательный"}. Время: {elapsed} мс.</p>
		<nav aria-label="Варианты загрузки">
			<p><Link href="/request-comparison?variant=parallel">Параллельно</Link> · <Link
				href="/request-comparison?variant=sequential">Последовательно</Link></p>
			<p><Link href={`/request-comparison?variant=${variant}&failure=list`}>Ошибка списка</Link> · <Link
				href={`/request-comparison?variant=${variant}&failure=detail`}>Ошибка карточки</Link></p>
		</nav>
		<h2>Журнал запросов</h2>
		<ol>{events.map((event, index) => <li key={index}>{event.at} мс — {event.source}: {event.action}</li>)}</ol>
		<h2>Данные</h2>
		<p>Курсов: {courses.length}. Карточка: {course.title}.</p>
	</main>;
}
