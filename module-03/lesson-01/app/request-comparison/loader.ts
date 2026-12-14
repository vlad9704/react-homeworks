import {performance} from "node:perf_hooks";
import {Course, isCourseArray} from "@/types/course";

type Event = { at: number; source: string; action: "start" | "finish" | "error" };

function isCourse(value: unknown): value is Course {
	return isCourseArray([value]);
}

export async function loadComparison(
	variant: "parallel" | "sequential",
	failure: "list" | "detail" | undefined,
) {
	const base = process.env.COURSE_API_URL;
	if (!base) throw new Error("Не задан COURSE_API_URL");

	const started = performance.now();
	const events: Event[] = [];

	async function request<T>(source: string, path: string, valid: (value: unknown) => value is T): Promise<T> {
		const mark = (action: Event["action"]) => {
			const event = {at: Math.round(performance.now() - started), source, action};
			events.push(event);
			console.info(`[${variant}] ${event.at} ms ${source}: ${action}`);
		};
		mark("start");
		try {
			const response = await fetch(`${base}${path}`, {cache: "no-store"});
			if (!response.ok) throw new Error(`${source}: HTTP ${response.status}`);
			const data: unknown = await response.json();
			if (!valid(data)) throw new Error(`${source}: некорректный ответ`);
			mark("finish");
			return data;
		} catch (error) {
			mark("error");
			throw error;
		}
	}

	const list = () => request("/courses", `/courses?delay=700${failure === "list" ? "&mode=error" : ""}`, isCourseArray);
	const detail = () => request("/courses/react", `/courses/react?delay=700${failure === "detail" ? "&mode=error" : ""}`, isCourse);
	const [courses, course] = variant === "parallel"
		? await Promise.all([list(), detail()])
		: [await list(), await detail()] as const;

	return {courses, course, events, elapsed: Math.round(performance.now() - started)};
}
