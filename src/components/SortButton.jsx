import { Button } from './button';
import styles from '../App.module.css';

export const SortButton = ({ todos, setTodos, isSorted, setIsSorted }) => {
	const handleSort = () => {
		setIsSorted((prev) => !prev);

		if (!isSorted) {
			const sorted = [...todos].sort((a, b) => a.title.localeCompare(b.title));
			setTodos(sorted);
		} else {
			fetch('http://localhost:3005/todos')
				.then((res) => res.json())
				.then(setTodos);
		}
	};
	return (
		<Button onClick={handleSort} className={styles.button}>
			{isSorted ? 'сбросить сортировку' : 'отрисовать по алфавиту'}
		</Button>
	);
};
