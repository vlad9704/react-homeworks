import {useState, type ChangeEvent, type FormEvent} from 'react'
import './App.css'

interface Course {
	id: string
	title: string
	category: string
	seats: number
	version: number
}

interface CourseListViewProps {
	items: Course[]
	emptyText: string
}

const initialCourses: Course[] = [
	{id: 'react', title: 'React-интерфейсы', category: 'frontend', seats: 12, version: 1},
	{id: 'typescript', title: 'Типизация данных', category: 'frontend', seats: 0, version: 1},
	{id: 'next', title: 'Серверный rendering', category: 'fullstack', seats: 8, version: 1},
	{id: 'testing', title: 'Проверка поведения UI', category: 'quality', seats: 5, version: 1}
]

const CourseListView = ({items, emptyText}: CourseListViewProps) => {
	if (items.length === 0) return <p>{emptyText}</p>

	return (
		<div>
			{items.map((item) => (
				<div key={item.id}
					 style={{display: 'flex', justifyContent: 'center', alignItems: 'center', columnGap: '10px'}}>
					<p>{item.title}: {item.seats}</p>
				</div>
			))}
		</div>
	)
}

function App() {
	const [courses, setCourses] = useState<Course[]>(initialCourses)
	const [selectedCourseId, setSelectedCourseId] = useState(initialCourses[0].id)

	const [title, setTitle] = useState('')
	const [seats, setSeats] = useState('')
	const [error, setError] = useState('')

	const changeTitle = (event: ChangeEvent<HTMLInputElement>) => {
		setTitle(event.target.value)
	}

	const changeSeats = (event: ChangeEvent<HTMLInputElement>) => {
		setSeats(event.target.value)
	}

	const changeSelectedCourse = (event: ChangeEvent<HTMLSelectElement>) => {
		setSelectedCourseId(event.target.value)
	}

	const changeCourse = (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault()

		const normalizedTitle = title.trim()
		const seatsValue = Number(seats)

		if (!normalizedTitle) {
			setError('Введите название курса')
			return
		}

		if (seats.trim() === '' || !Number.isInteger(seatsValue) || seatsValue < 0) {
			setError('Количество мест должно быть целым числом от 0')
			return
		}

		setCourses(prev => prev.map(course =>
			course.id === selectedCourseId
				? {...course, title: normalizedTitle, seats: seatsValue}
				: course
		))

		setError('')
		setTitle('')
		setSeats('')
	}

	return (
		<>
			<CourseListView
				items={courses}
				emptyText="Курсов нет"
			/>

			<hr style={{width: '100%'}}/>

			<h4>Выберите курс, который хотите изменить</h4>

			<div>
				<select
					name="course"
					id="course"
					value={selectedCourseId}
					onChange={changeSelectedCourse}
				>
					{courses.map(course => (
						<option key={course.id} value={course.id}>
							{course.title}
						</option>
					))}
				</select>
			</div>

			<form onSubmit={changeCourse}>
				<label>
					<p>Мест</p>
					<input
						type="number"
						value={seats}
						onChange={changeSeats}
					/>
				</label>

				<label>
					<p>Название</p>
					<input
						type="text"
						value={title}
						onChange={changeTitle}
					/>
				</label>

				{error && <p style={{color: 'red'}}>{error}</p>}

				<br/>
				<button type="submit">Применить</button>
			</form>
		</>
	)
}

export default App
