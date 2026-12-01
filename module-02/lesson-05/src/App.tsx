import type {ReactNode} from 'react';
import './App.css';

// Описание одной колонки
interface Column<T> {
	id: string;
	title: string;
	render: (row: T) => ReactNode;
}

// Описание свойств таблицы
interface TableProps<T> {
	rows: T[];
	columns: Column<T>[];
	getRowKey: (row: T) => string;
}

// Универсальный компонент таблицы
function Table<T>(props: TableProps<T>) {
	const {rows, columns, getRowKey} = props;

	if (!rows.length) {
		return <div>Нет данных</div>;
	}

	return (
		<table>
			<thead>
			<tr>
				{columns.map((column) => (
					<th key={column.id}>{column.title}</th>
				))}
			</tr>
			</thead>

			<tbody>
			{rows.map((row) => (
				<tr key={getRowKey(row)}>
					{columns.map((column) => (
						<td key={column.id}>
							{column.render(row)}
						</td>
					))}
				</tr>
			))}
			</tbody>
		</table>
	);
}

// Данные курсов
const courses = [
	{id: 'react', title: 'React-интерфейсы', category: 'frontend', seats: 12},
	{id: 'typescript', title: 'Типизация данных', category: 'frontend', seats: 0},
	{id: 'next', title: 'Серверный rendering', category: 'fullstack', seats: 8},
	{id: 'testing', title: 'Проверка поведения UI', category: 'quality', seats: 5}
];

// Колонки курсов
type Course = typeof courses[number];

const courseColumns: Column<Course>[] = [
	{
		id: 'title',
		title: 'Название',
		render: (row) => row.title
	},
	{
		id: 'category',
		title: 'Категория',
		render: (row) => row.category
	},
	{
		id: 'seats',
		title: 'Свободные места',
		render: (row) => row.seats
	}
];

// Данные заявок
const applications = [
	{id: 'app-1', status: 'Новая'},
	{id: 'app-2', status: 'В работе'},
	{id: 'app-3', status: 'Завершена'}
];

type Application = typeof applications[number];

// Колонки заявок
const applicationColumns: Column<Application>[] = [
	{
		id: 'id',
		title: 'Номер заявки',
		render: (row) => row.id
	},
	{
		id: 'status',
		title: 'Статус',
		render: (row) => row.status
	}
];

const emptyApplications: Application[] = [];

function App() {
	return (
		<>
			<hr style={{width: '100%'}}/>

			<Table
				rows={courses}
				columns={courseColumns}
				getRowKey={(row) => row.id}
			/>

			<hr style={{width: '100%'}}/>

			<Table
				rows={applications}
				columns={applicationColumns}
				getRowKey={(row) => row.id}
			/>

			<hr style={{width: '100%'}}/>

			<Table
				rows={emptyApplications}
				columns={applicationColumns}
				getRowKey={(row) => row.id}
			/>
		</>
	);
}

export default App;