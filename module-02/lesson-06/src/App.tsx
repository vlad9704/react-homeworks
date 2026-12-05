import './App.css'

interface Course {
	id: number;
	title: string;
	seats: number;
	version: number;
	description: string;
}

// Тип для предварительного просмотра курса
type CoursePreview = Pick<Course, 'id' | 'title'>;

// Тип для редактирования курса
type CourseEdit = Partial<Pick<Course, 'title' | 'seats'>> & {
	id?: never;
	version?: never;
};

// Создаём новый объект с изменениями
function applyEdit(course: Course, edit: CourseEdit): Course {
	return {
		...course,
		...(edit.title !== undefined && {title: edit.title}),
		...(edit.seats !== undefined && {seats: edit.seats})
	};
}

const course: Course = {
	id: 1,
	title: 'React Basics',
	seats: 10,
	version: 1,
	description: 'Основы React'
};

// Проверяем CoursePreview
const preview: CoursePreview = {
	id: course.id,
	title: course.title
};

console.log('Preview:', preview);

// Обычное редактирование
const updatedCourse = applyEdit(course, {
	title: 'React Advanced',
	seats: 20
});

console.log('Исходный курс:', course);
console.log('Обновлённый курс:', updatedCourse);

// Проверяем допустимые изменения
applyEdit(course, {title: 'React Advanced'});
applyEdit(course, {seats: 20});
applyEdit(course, {});

// @ts-expect-error id нельзя изменять
applyEdit(course, {id: 2});

// @ts-expect-error version нельзя изменять
applyEdit(course, {version: 3});

// Проверяем запрет через переменную
const editWithExtraFields = {
	title: 'Новое название',
	id: 2,
	version: 3,
	description: 'Новое описание'
};

// @ts-expect-error id и version запрещены даже через переменную
const protectedCourse = applyEdit(course, editWithExtraFields);

console.log('Проверка защиты:', protectedCourse);

// Проверяем, что исходный объект не изменился
console.log('Исходный объект после обновления:', course);
console.log('ID не изменился:', protectedCourse.id === course.id);
console.log('Version не изменился:', protectedCourse.version === course.version);
console.log('Description не изменился:', protectedCourse.description === course.description);

function App() {
	return (
		<></>
	)
}

export default App
