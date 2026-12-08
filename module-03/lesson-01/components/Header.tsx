import Link from "next/link";
import {BookOpen, Info, HouseArrowRight} from "lucide-react";

export default function Header() {
	return (
		<header>
			<nav>
				<Link href="/">
					<HouseArrowRight size={18} />
				</Link>

				<Link href="/catalog">
					<BookOpen size={18}/>
					Каталог
				</Link>

				<Link href="/about">
					<Info size={18}/>
					О проекте
				</Link>
			</nav>
		</header>
	);
}