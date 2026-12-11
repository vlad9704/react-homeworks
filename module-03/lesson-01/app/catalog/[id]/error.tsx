"use client";

import Link from "next/link";

export default function CourseError({
	error,
	retry,
}: {
	error: Error & { digest?: string };
	retry: () => void;
}) {
	return (
		<section role="alert">
			<h2>Не удалось загрузить курс</h2>
			<p>{error.message}</p>
			<p>
				Для локальной проверки очистите cookie simulate-course-error и
				повторите попытку.
			</p>
			<button onClick={() => retry()}>Повторить загрузку</button>
			<p>
				<Link href="/catalog">Вернуться к каталогу</Link>
			</p>
		</section>
	);
}
