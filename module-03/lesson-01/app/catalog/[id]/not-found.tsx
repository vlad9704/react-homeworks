import Link from "next/link";

export default function CourseNotFound() {
	return (
		<section>
			<h2>Курс не найден</h2>
			<p>Проверьте адрес или выберите курс из каталога.</p>
			<Link href="/catalog">Вернуться к каталогу</Link>
		</section>
	);
}
