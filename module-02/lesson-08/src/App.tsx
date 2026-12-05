import {useState} from 'react';

type CourseCategory = 'frontend' | 'fullstack' | 'quality';

interface Course {
	id: string;
	title: string;
	category: CourseCategory;
	seats: number;
	version: number;
}

interface ValidationError {
	path: string;
	message: string;
}

type ValidationResult =
	| { success: true; data: Course[] }
	| { success: false; error: ValidationError };

const coursesJson: unknown = [
	{id: 'react', title: 'React-интерфейсы', category: 'frontend', seats: 12, version: 1},
	{id: 'typescript', title: 'Типизация данных', category: 'frontend', seats: 0, version: 1},
	{id: 'next', title: 'Серверный rendering', category: 'fullstack', seats: 8, version: 1},
	{id: 'testing', title: 'Проверка поведения UI', category: 'quality', seats: 5, version: 1},
];

const invalidCoursesJson: unknown = [
	{id: 'broken', title: null, category: 'frontend', seats: 'many', version: 1},
	{id: 12, title: 'Неверный id', category: 'quality', seats: -1, version: 0},
];

function isObject(value: unknown): value is Record<string, unknown> {
	return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function validateCourses(data: unknown): ValidationResult {
	if (!Array.isArray(data)) {
		return {
			success: false,
			error: {path: 'courses', message: 'Ожидался массив курсов'},
		};
	}

	const categories: CourseCategory[] = ['frontend', 'fullstack', 'quality'];
	const courses: Course[] = [];

	for (let i = 0; i < data.length; i++) {
		const course = data[i];
		const path = `courses[${i}]`;

		if (!isObject(course)) {
			return {success: false, error: {path, message: 'Ожидался объект курса'}};
		}

		if (typeof course.id !== 'string' || !course.id.trim()) {
			return {success: false, error: {path: `${path}.id`, message: 'ID должен быть непустой строкой'}};
		}

		if (typeof course.title !== 'string' || !course.title.trim()) {
			return {success: false, error: {path: `${path}.title`, message: 'Название должно быть непустой строкой'}};
		}

		if (typeof course.category !== 'string' || !categories.includes(course.category as CourseCategory)) {
			return {success: false, error: {path: `${path}.category`, message: 'Неизвестная категория'}};
		}

		if (typeof course.seats !== 'number' || !Number.isInteger(course.seats) || course.seats < 0) {
			return {
				success: false,
				error: {path: `${path}.seats`, message: 'Количество мест должно быть целым числом от 0'}
			};
		}

		if (typeof course.version !== 'number' || !Number.isInteger(course.version) || course.version < 1) {
			return {success: false, error: {path: `${path}.version`, message: 'Версия должна быть целым числом от 1'}};
		}

		courses.push({
			id: course.id,
			title: course.title,
			category: course.category as CourseCategory,
			seats: course.seats,
			version: course.version,
		});
	}

	return {success: true, data: courses};
}

function App() {
	const [courses, setCourses] = useState<Course[]>([]);
	const [error, setError] = useState<string | null>(null);

	function checkCourses(data: unknown) {
		setCourses([]);
		setError(null);

		const result = validateCourses(data);

		if (!result.success) {
			setError(`${result.error.path}: ${result.error.message}`);
			return;
		}

		setCourses(result.data);
	}

	return (
		<div>
			<h1>Проверка JSON</h1>

			<button onClick={() => checkCourses(coursesJson)}>
				Проверить courses.json
			</button>

			<button onClick={() => checkCourses(invalidCoursesJson)}>
				Проверить invalid-courses.json
			</button>

			{error && <p style={{color: 'red'}}>{error}</p>}

			<ul>
				{courses.map(course => (
					<li key={course.id}>
						{course.title} | {course.category} | Мест: {course.seats} | Версия: {course.version}
					</li>
				))}
			</ul>
		</div>
	);
}

export default App
