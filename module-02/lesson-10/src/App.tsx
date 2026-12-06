import {useState, type FormEvent} from 'react'
import './App.css'

const categories = ['frontend', 'fullstack', 'quality'] as const

type Category = typeof categories[number]

function isCategory(value: unknown): value is Category {
	return typeof value === 'string' &&
		categories.includes(value as Category)
}

// DTO: структура входящих данных
interface CourseDTO {
	id: string
	title: string
	category: Category
	seats: number
	version: number
}

// Model: внутренняя модель приложения
interface Course {
	id: string
	title: string
	category: Category
	seats: number
	version: number
}

// Draft формы
interface CourseDraft {
	title: string
	seats: string
}

// Ошибки формы
interface CourseErrors {
	title?: string
	seats?: string
}

// Состояние загрузки
type LoadState =
	| { status: 'idle' }
	| { status: 'success' }
	| { status: 'error'; message: string }

// Корректные данные
const validFixture: unknown = [
	{
		id: 'react',
		title: 'React-интерфейсы',
		category: 'frontend',
		seats: 12,
		version: 1,
	},
	{
		id: 'typescript',
		title: 'Типизация данных',
		category: 'frontend',
		seats: 0,
		version: 1,
	},
	{
		id: 'next',
		title: 'Серверный rendering',
		category: 'fullstack',
		seats: 8,
		version: 1,
	},
	{
		id: 'testing',
		title: 'Проверка поведения UI',
		category: 'quality',
		seats: 5,
		version: 1,
	},
]

// Повреждённые данные
const invalidFixture: unknown = [
	{
		id: 'broken',
		title: null,
		category: 'frontend',
		seats: 'many',
		version: 1,
	},
	{
		id: 12,
		title: 'Неверный id',
		category: 'quality',
		seats: -1,
		version: 0,
	},
	{
		id: 'invalid-category',
		title: 'Некорректная категория',
		category: 'not-a-category',
		seats: 5,
		version: 1,
	},
]

// Пустой набор
const emptyFixture: unknown = []

// Все fixtures
const fixtures = {
	valid: validFixture,
	broken: invalidFixture,
	empty: emptyFixture,
}

// Проверка объекта
function isRecord(
	value: unknown
): value is Record<string, unknown> {
	return (
		typeof value === 'object' &&
		value !== null &&
		!Array.isArray(value)
	)
}

// Проверка одного курса
function isCourseDTO(value: unknown): value is CourseDTO {
	return (
		isRecord(value) &&
		typeof value.id === 'string' &&
		value.id.trim().length > 0 &&
		typeof value.title === 'string' &&
		value.title.trim().length > 0 &&
		value.title.length <= 80 &&
		isCategory(value.category) &&
		typeof value.seats === 'number' &&
		Number.isInteger(value.seats) &&
		value.seats >= 0 &&
		typeof value.version === 'number' &&
		Number.isInteger(value.version) &&
		value.version >= 1
	)
}

// Проверка массива курсов
function validateCourses(value: unknown): CourseDTO[] {
	if (!Array.isArray(value)) {
		throw new Error('Ожидался массив курсов')
	}

	if (!value.every(isCourseDTO)) {
		throw new Error(
			'Некорректные данные курсов. Проверьте id, title, category, seats и version.'
		)
	}

	return value
}

// Преобразование DTO в Model
function toCourse(dto: CourseDTO): Course {
	return {
		id: dto.id,
		title: dto.title,
		category: dto.category,
		seats: dto.seats,
		version: dto.version,
	}
}

// Загрузка и преобразование данных
function loadCourses(value: unknown): Course[] {
	const validated = validateCourses(value)

	return validated.map(toCourse)
}

// Валидация формы
function validateDraft(draft: CourseDraft): CourseErrors {
	const errors: CourseErrors = {}

	const title = draft.title.trim()

	if (title.length < 1 || title.length > 80) {
		errors.title =
			'Название должно содержать от 1 до 80 символов'
	}

	if (
		!/^\d+$/.test(draft.seats) ||
		!Number.isInteger(Number(draft.seats))
	) {
		errors.seats = 'Введите целое неотрицательное число'
	}

	return errors
}

function App() {
	const [courses, setCourses] = useState<Course[]>([])

	const [loadState, setLoadState] = useState<LoadState>({
		status: 'idle',
	})

	const [selectedId, setSelectedId] = useState<string | null>(null)

	const [draft, setDraft] = useState<CourseDraft>({
		title: '',
		seats: '',
	})

	const [errors, setErrors] = useState<CourseErrors>({})

	// Выбранный курс
	const selectedCourse =
		courses.find(course => course.id === selectedId) ?? null

	// Загрузка fixture
	function handleLoad(fixture: keyof typeof fixtures) {
		try {
			const result = loadCourses(fixtures[fixture])

			setCourses(result)
			setSelectedId(null)
			setDraft({title: '', seats: ''})
			setErrors({})
			setLoadState({status: 'success'})
		} catch (error) {
			setCourses([])
			setSelectedId(null)
			setDraft({title: '', seats: ''})
			setErrors({})

			setLoadState({
				status: 'error',
				message:
					error instanceof Error
						? error.message
						: 'Неизвестная ошибка загрузки',
			})
		}
	}

	// Выбор курса для редактирования
	function handleSelect(course: Course) {
		setSelectedId(course.id)

		setDraft({
			title: course.title,
			seats: String(course.seats),
		})

		setErrors({})
	}

	// Изменение полей формы
	function handleDraftChange(
		field: keyof CourseDraft,
		value: string
	) {
		setDraft(previous => ({
			...previous,
			[field]: value,
		}))
	}

	// Сохранение изменений
	function handleSubmit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault()

		const validationErrors = validateDraft(draft)

		setErrors(validationErrors)

		if (Object.keys(validationErrors).length > 0) {
			return
		}

		if (!selectedCourse) {
			return
		}

		const updatedCourse: Course = {
			...selectedCourse,
			title: draft.title.trim(),
			seats: Number(draft.seats),
		}

		setCourses(previous =>
			previous.map(course =>
				course.id === selectedCourse.id
					? updatedCourse
					: course
			)
		)

		setSelectedId(null)
		setDraft({title: '', seats: ''})
		setErrors({})
	}

	// Отмена редактирования
	function handleCancel() {
		setSelectedId(null)
		setDraft({title: '', seats: ''})
		setErrors({})
	}

	return (
		<main>
			<h1>Управление курсами</h1>

			<section>
				<h2>Загрузка данных</h2>

				<button onClick={() => handleLoad('valid')}>
					Корректные данные
				</button>

				<button onClick={() => handleLoad('empty')}>
					Пустой набор
				</button>

				<button onClick={() => handleLoad('broken')}>
					Повреждённые данные
				</button>
			</section>

			<section>
				<h2>Список курсов</h2>

				{loadState.status === 'idle' && (
					<p>Выберите набор данных для загрузки</p>
				)}

				{loadState.status === 'error' && (
					<p role="alert">
						Ошибка загрузки: {loadState.message}
					</p>
				)}

				{loadState.status === 'success' &&
					courses.length === 0 && (
						<p>Курсы не найдены</p>
					)}

				{courses.length > 0 && (
					<table>
						<thead>
						<tr>
							<th>ID</th>
							<th>Название</th>
							<th>Категория</th>
							<th>Места</th>
							<th>Версия</th>
							<th>Действие</th>
						</tr>
						</thead>

						<tbody>
						{courses.map(course => (
							<tr key={course.id}>
								<td>{course.id}</td>
								<td>{course.title}</td>
								<td>{course.category}</td>
								<td>{course.seats}</td>
								<td>{course.version}</td>
								<td>
									<button
										onClick={() =>
											handleSelect(course)
										}
									>
										Редактировать
									</button>
								</td>
							</tr>
						))}
						</tbody>
					</table>
				)}
			</section>

			{selectedCourse && (
				<section>
					<h2>Редактирование курса</h2>

					<form onSubmit={handleSubmit}>
						<div>
							<label htmlFor="title">
								Название курса
							</label>

							<input
								id="title"
								type="text"
								value={draft.title}
								onChange={event =>
									handleDraftChange(
										'title',
										event.target.value
									)
								}
							/>

							{errors.title && (
								<p role="alert">{errors.title}</p>
							)}
						</div>

						<div>
							<label htmlFor="seats">
								Количество мест
							</label>

							<input
								id="seats"
								type="text"
								inputMode="numeric"
								value={draft.seats}
								onChange={event =>
									handleDraftChange(
										'seats',
										event.target.value
									)
								}
							/>

							{errors.seats && (
								<p role="alert">{errors.seats}</p>
							)}
						</div>

						<button type="submit">
							Сохранить
						</button>

						<button
							type="button"
							onClick={handleCancel}
						>
							Отмена
						</button>
					</form>
				</section>
			)}
		</main>
	)
}

export default App