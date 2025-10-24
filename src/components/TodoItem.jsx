import { Button } from './button';
import styles from '../App.module.css';

export const TodoItem = ({
	todo,
	editingId,
	editText,
	setEditText,
	startEdit,
	saveEdit,
	deleteTodo,
	highlightText,
	searchTerm,
}) => {
	return (
		<li key={todo.id} className={styles.li}>
			{editingId === todo.id ? (
				<>
					<input
						value={editText}
						onChange={(e) => setEditText(e.target.value)}
						className={styles.input}
					/>
					<Button onClick={() => saveEdit(todo.id)} className={styles.button}>
						Сохранить
					</Button>
				</>
			) : (
				<>
					{highlightText(todo.title, searchTerm)}
					<Button onClick={() => startEdit(todo)} className={styles.button}>
						Редактировать
					</Button>
					<Button onClick={() => deleteTodo(todo.id)} className={styles.button}>
						удалить задачу
					</Button>
				</>
			)}
		</li>
	);
};
