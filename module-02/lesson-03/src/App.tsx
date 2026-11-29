import {useState} from 'react'
import './App.css'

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

function CourseList() {
	const { selectedId, select, reset } = useSelection();

	const courses = [
		{ id: '1', title: 'React' },
		{ id: '2', title: 'TypeScript' },
	];

	return (
		<div>
			{courses.map((course) => (
				<button
					key={course.id}
					onClick={() => select(course.id)}
				>
					{course.title}
				</button>
			))}

			<p>Выбранный ID: {selectedId ?? 'Ничего не выбрано'}</p>

			<button onClick={reset}>Сбросить</button>
		</div>
	);
}

function SelectedCourse() {
	const { selectedId, reset } = useSelection();

	return (
		<div>
			<h3>Выбранный курс</h3>
			<p>{selectedId ?? 'Курс не выбран'}</p>
			<button onClick={reset}>Сбросить</button>
		</div>
	);
}

function ExampleError() {
	const { select } = useSelection();

	select('123'); // OK
	// select(123);   // TypeScript error

	return null;
}

function App() {
	return (
		<>
			<CourseList/>
			<hr style={{width: '100%'}}/>
			<SelectedCourse/>
			<ExampleError/>
		</>
	)
}

export default App
