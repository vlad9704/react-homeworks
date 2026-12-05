import {useState} from 'react';

interface Course {
	id: string;
	title: string;
	seats: number;
	version: number;
}

interface CourseDraft {
	title: string;
	seats: string;
}

interface FormErrors {
	title?: string;
	seats?: string;
}

const initialCourse: Course = {
	id: 'react',
	title: 'React-интерфейсы',
	seats: 12,
	version: 1,
};

function App() {
	const [course, setCourse] = useState<Course>(initialCourse);

	const [draft, setDraft] = useState<CourseDraft>({
		title: course.title,
		seats: String(course.seats),
	});

	const [errors, setErrors] = useState<FormErrors>({});

	function handleChange(field: keyof CourseDraft, value: string) {
		setDraft((prev) => ({
			...prev,
			[field]: value,
		}));
	}

	function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
		e.preventDefault();

		const newErrors: FormErrors = {};

		const trimmedTitle = draft.title.trim();
		const seatsNumber = Number(draft.seats);

		if (trimmedTitle.length < 1 || trimmedTitle.length > 80) {
			newErrors.title = 'Название должно содержать от 1 до 80 символов';
		}

		if (
			draft.seats.trim() === '' ||
			!Number.isInteger(seatsNumber) ||
			seatsNumber < 0
		) {
			newErrors.seats = 'Количество мест должно быть целым числом от 0';
		}

		setErrors(newErrors);

		if (Object.keys(newErrors).length > 0) {
			return;
		}

		const updatedCourse: Course = {
			...course,
			title: trimmedTitle,
			seats: seatsNumber,
		};

		setCourse(updatedCourse);

		console.log('Успешное сохранение:', updatedCourse);
	}

	function handleCancel() {
		setDraft({
			title: course.title,
			seats: String(course.seats),
		});

		setErrors({});
	}

	return (
		<div>
			<h2>Редактирование курса</h2>

			<form onSubmit={handleSubmit}>
				<div>
					<label>Название курса</label>
					<input
						value={draft.title}
						onChange={(e) => handleChange('title', e.target.value)}
					/>
					{errors.title && <p>{errors.title}</p>}
				</div>

				<div>
					<label>Количество мест</label>
					<input
						type="number"
						value={draft.seats}
						onChange={(e) => handleChange('seats', e.target.value)}
					/>
					{errors.seats && <p>{errors.seats}</p>}
				</div>

				<button type="submit">Сохранить</button>
				<button type="button" onClick={handleCancel}>
					Отмена
				</button>
			</form>

			<h3>Модель Course</h3>
			<pre>{JSON.stringify(course, null, 2)}</pre>
		</div>
	);
}

export default App;
