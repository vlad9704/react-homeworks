function groupBy<T>(
	items: T[],
	getKey: (item: T) => string
): Record<string, T[]> {
	const groups: Record<string, T[]> = Object.create(null);

	for (const item of items) {
		const key = getKey(item);

		if (!groups[key]) {
			groups[key] = [];
		}

		groups[key].push(item);
	}

	return groups;
}

interface TestItem {
	id: number;
	key: string;
}

const testItems: TestItem[] = [
	{ id: 1, key: 'constructor' },
	{ id: 2, key: '__proto__' },
	{ id: 3, key: 'constructor' },
	{ id: 4, key: 'Frontend' },
];

const groupedTestItems = groupBy(testItems, item => item.key);

console.log(groupedTestItems);
console.log(groupedTestItems['constructor']);
console.log(groupedTestItems['__proto__']);
console.log(groupedTestItems['Frontend']);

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