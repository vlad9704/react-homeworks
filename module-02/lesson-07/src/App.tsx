interface CourseDTO {
	course_id: string;
	course_title: string;
	seats_available: number;
}

interface Course {
	id: string;
	title: string;
	seats: number;
	available: boolean;
}

function mapCourse(dto: CourseDTO): Course {
	return {
		id: dto.course_id,
		title: dto.course_title,
		seats: dto.seats_available,
		available: dto.seats_available > 0,
	};
}

// Проверяем два разных значения
const courseDTO: CourseDTO = {
	course_id: '1',
	course_title: 'React',
	seats_available: 0,
};

const course1 = mapCourse(courseDTO);

const course2 = mapCourse({
	...courseDTO,
	seats_available: 8,
});

console.log(course1);
// { id: '1', title: 'React', seats: 0, available: false }

console.log(course2);
// { id: '1', title: 'React', seats: 8, available: true }

// Проверяем, что исходный DTO не изменился
console.log(courseDTO.seats_available); // 0

function App() {
	return (
		<>

		</>
	)
}

export default App
