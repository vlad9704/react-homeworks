export default function CatalogLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<section>
			<h1>Каталог курсов</h1>
			{children}
		</section>
	);
}