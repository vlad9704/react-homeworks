"use client";

import {useState} from "react";

type Props = {
	id: string | number;
	title: string;
};

export default function FavoriteButton({id, title}: Props) {
	const [isFavorite, setIsFavorite] = useState(false);

	return (
		<button
			type="button"
			data-course-id={id}
			aria-label={`${title}: ${isFavorite ? "в избранном" : "не в избранном"}`}
			aria-pressed={isFavorite}
			onClick={() => setIsFavorite((prev) => !prev)}
		>
			{isFavorite ? "★ Удалить из избранного" : "☆ В избранное"}
		</button>
	);
}
