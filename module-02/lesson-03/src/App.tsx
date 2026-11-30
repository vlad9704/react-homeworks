import {useState} from 'react';
import './App.css';

interface UseSelectionResult {
	selectedId: string | null;
	select: (id: string) => void;
	reset: () => void;
}

function useSelection(): UseSelectionResult {
	const [selectedId, setSelectedId] = useState<string | null>(null);

	const select = (id: string) => {
		setSelectedId(id);
	};

	const reset = () => {
		setSelectedId(null);
	};

	return {
		selectedId,
		select,
		reset,
	};
}

// Отрицательный пример проверки типизации
const typeCheck = (select: (id: string) => void) => {
	select('123'); // OK

	// @ts-expect-error select принимает только string
	select(123);
};

void typeCheck;

interface Course {
	id: string;
	title: string;
}

function CourseList({selection}: { selection: UseSelectionResult }) {
	const courses: Course[] = [
		{id: '1', title: 'React'},
		{id: '2', title: 'TypeScript'},
	];

	return (
		<div>
			<h3>Список курсов</h3>

			{courses.map((course) => (
				<button
					key={course.id}
					onClick={() => selection.select(course.id)}
				>
					{course.title}
				</button>
			))}

			<p>
				Выбранный ID: {selection.selectedId ?? 'Ничего не выбрано'}
			</p>

			<button onClick={selection.reset}>Сбросить</button>
		</div>
	);
}

function SelectedCourse({selection}: { selection: UseSelectionResult }) {
	return (
		<div>
			<h3>Выбранный курс</h3>

			<p>{selection.selectedId ?? 'Курс не выбран'}</p>

			<button onClick={selection.reset}>Сбросить</button>
		</div>
	);
}

function App() {
	const selection = useSelection();

	return (
		<>
			<CourseList selection={selection}/>

			<hr style={{width: '100%'}}/>

			<SelectedCourse selection={selection}/>
		</>
	);
}

export default App;
