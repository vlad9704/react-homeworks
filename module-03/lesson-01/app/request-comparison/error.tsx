"use client";

export default function RequestComparisonError({retry}: { error: Error; retry: () => void }) {
	return <main role="alert">
		<h1>Не удалось загрузить страницу</h1>
		<p>Один из источников вернул ошибку. Данные страницы не отображаются.</p>
		<button onClick={retry}>Повторить загрузку</button>
	</main>;
}
