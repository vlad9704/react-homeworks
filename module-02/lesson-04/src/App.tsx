function groupBy<T>(
	items: T[],
	getKey: (item: T) => string
): Record<string, T[]> {
	return items.reduce((groups, item) => {
		const key = getKey(item);

		if (!groups[key]) {
			groups[key] = [];
		}

		groups[key].push(item);

		return groups;
	}, {} as Record<string, T[]>);
}

interface Course {
	id: number;
	title: string;
	category: string;
}

const courses: Course[] = [
	{id: 1, title: 'React', category: 'Frontend'},
	{id: 2, title: 'PHP', category: 'Backend'},
	{id: 3, title: 'Vue', category: 'Frontend'},
	{id: 4, title: 'Laravel', category: 'Backend'},
];

const groupedCourses = groupBy(courses, course => course.category);

console.log(groupedCourses);

interface Application {
	id: number;
	status: string;
}

const applications: Application[] = [
	{id: 1, status: 'new'},
	{id: 2, status: 'completed'},
	{id: 3, status: 'new'},
	{id: 4, status: 'processing'},
];

const groupedApplications = groupBy(
	applications,
	application => application.status
);

console.log(groupedApplications)

const emptyGroups = groupBy<Course>([], course => course.category);

console.log(emptyGroups); // {}

function App() {
	return null
}

export default App