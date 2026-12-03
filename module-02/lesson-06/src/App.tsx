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
type CourseEdit = Partial<Pick<Course, 'title' | 'seats'>>;

// Создаём новый объект с изменениями
function applyEdit(course: Course, edit: CourseEdit): Course {
	return {
		...course,
		...edit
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

// Проверяем редактирование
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

// @ts-expect-error description нельзя изменять
applyEdit(course, {description: 'Новое описание'});

function App() {
	return (
		<></>
	)
}

export default App
