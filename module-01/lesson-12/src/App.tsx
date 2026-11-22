import {useCallback, useState} from 'react';

interface Course {
	id: number
	title: string
	category: string
	seats: number
	version: number
}

const courses: Course[] = [
	{id: 1, title: 'React-интерфейсы', category: 'frontend', seats: 12, version: 1},
	{id: 2, title: 'Типизация данных', category: 'frontend', seats: 0, version: 1},
	{id: 3, title: 'Серверный rendering', category: 'fullstack', seats: 8, version: 1},
	{id: 4, title: 'Проверка поведения UI', category: 'quality', seats: 5, version: 1},
]

// Custom Hook избранных курсов
function useFavorites() {
	const [ids, setIds] = useState<number[]>([])

	const toggle = useCallback((id: number) => {
		setIds(prev =>
			prev.includes(id)
				? prev.filter(item => item !== id)
				: [...prev, id]
		)
	}, [])

	const clear = useCallback(() => {
		setIds([])
	}, [])

	return {ids, toggle, clear}
}

function App() {
	const [search, setSearch] = useState('');
	const [category, setCategory] = useState('all');
	const [selectedCourseId, setSelectedCourseId] = useState<number | null>(null);

	const {ids: favoriteIds, toggle, clear} = useFavorites();

	// Производный список курсов
	const filteredCourses = courses.filter(course => {
		const matchesSearch = course.title
			.toLowerCase()
			.includes(search.toLowerCase());

		const matchesCategory =
			category === 'all' || course.category === category;

		return matchesSearch && matchesCategory;
	});

	// Производные данные избранного
	const favoriteCourses = courses.filter(course =>
		favoriteIds.includes(course.id)
	);

	const selectedCourse =
		courses.find(course => course.id === selectedCourseId) ?? null;

	const categories = ['all', ...new Set(courses.map(course => course.category))];

	const resetSearch = () => {
		setSearch('');
		setCategory('all');
	};

	return (
		<main>
			<h1>Course Dashboard</h1>

			<hr/>

			{/* Поиск и фильтрация */}
			<section>
				<h2>Каталог курсов</h2>

				<input
					type="text"
					placeholder="Поиск курса..."
					value={search}
					onChange={event => setSearch(event.target.value)}
				/>

				<select
					value={category}
					onChange={event => setCategory(event.target.value)}
				>
					{categories.map(item => (
						<option key={item} value={item}>
							{item === 'all' ? 'Все категории' : item}
						</option>
					))}
				</select>

				<button onClick={resetSearch}>
					Сбросить поиск и фильтр
				</button>

				<p>Найдено курсов: {filteredCourses.length}</p>

				{filteredCourses.length === 0 ? (
					<p>Курсы не найдены</p>
				) : (
					<div style={{display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap'}}>
						{filteredCourses.map(course => (
							<article key={course.id}>
								<h3>{course.title}</h3>
								<p>Категория: {course.category}</p>
								<p>Версия: {course.version}</p>
								<p>Мест: {course.seats}</p>

								<button onClick={() => setSelectedCourseId(course.id)}>
									Выбрать курс
								</button>

								<button onClick={() => toggle(course.id)}>
									{favoriteIds.includes(course.id)
										? 'Убрать из избранного'
										: 'В избранное'}
								</button>
							</article>
						))}
					</div>
				)}
			</section>

			<hr/>

			{/* Отдельная панель выбранного курса */}
			<section>
				<h2>Выбранный курс</h2>

				{selectedCourse ? (
					<article>
						<h3>{selectedCourse.title}</h3>
						<p>Категория: {selectedCourse.category}</p>
						<button onClick={() => setSelectedCourseId(null)}>
							Снять выбор
						</button>
					</article>
				) : (
					<p>Курс не выбран</p>
				)}
			</section>

			<hr/>

			{/* Избранное */}
			<section>
				<h2>Избранное ({favoriteCourses.length})</h2>

				{favoriteCourses.length === 0 ? (
					<p>Избранных курсов пока нет</p>
				) : (
					favoriteCourses.map(course => (
						<article key={course.id}>
							<h3>{course.title}</h3>
							<button onClick={() => toggle(course.id)}>
								Убрать из избранного
							</button>
						</article>
					))
				)}

				<div>___________________</div>

				<button
					onClick={clear}
					disabled={favoriteIds.length === 0}
				>
					Очистить избранное
				</button>
				<br/>
				<br/>
			</section>
		</main>
	);
}

export default App;
