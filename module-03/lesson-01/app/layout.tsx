import type {Metadata} from "next";
import Header from "@/components/Header";

export const metadata: Metadata = {
	title: "Courses",
	description: "Каталог курсов",
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="ru">
		<body>
		<Header/>
		<main>{children}</main>
		</body>
		</html>
	);
}