import { useEffect, useState } from 'react';
import styles from './App.module.css';
import { Input } from './components/Input';
import { Button } from './components/button';
import { TodoList } from './components/TodoList';
import { SortButton } from './components/SortButton';

export const App = () => {
	const [todos, setTodos] = useState([]);
	const [text, setText] = useState('');
	const [editingId, setEditingId] = useState(null);
	const [editText, setEditText] = useState('');
	const [isSorted, setIsSorted] = useState(false);
	const [searchTerm, setSearchTerm] = useState('');

	const highlightText = (text, highlight) => {
		if (!highlight) return text;
		const parts = text.split(new RegExp(`(${highlight})`, 'gi'));
		return parts.map((part, i) =>
			part.toLowerCase() === highlight.toLowerCase() ? (
				<mark key={i}>{part}</mark>
			) : (
				part
			),
		);
	};

	useEffect(() => {
		fetch('http://localhost:3005/todos')
			.then((res) => res.json())
			.then((data) => setTodos(data))
			.catch((err) => console.error(err));
	}, []);

	const addTodoList = () => {
		if (!text.trim()) return;

		fetch('http://localhost:3005/todos', {
			method: 'POST',
			headers: { 'Content-Type': 'application/json;charset=utf-8' },
			body: JSON.stringify({
				title: text,
			}),
		})
			.then((res) => res.json())
			.then((newTodo) => {
				setTodos([...todos, newTodo]);
				setText('');
			});
	};
	const startEdit = (todo) => {
		setEditingId(todo.id);
		setEditText(todo.title);
	};

	const saveEdit = (id) => {
		fetch(`http://localhost:3005/todos/${id}`, {
			method: 'PATCH',
			headers: { 'Content-Type': 'application/json;charset=utf-8' },
			body: JSON.stringify({ title: editText }),
		})
			.then((res) => res.json())
			.then((updated) => {
				setTodos(todos.map((todo) => (todo.id === id ? updated : todo)));
				setEditText('');
				setEditingId(null);
			});
	};

	const deleteTodo = (id) => {
		fetch(`http://localhost:3005/todos/${id}`, {
			method: 'DELETE',
		}).then(() => setTodos(todos.filter((todo) => todo.id !== id)));
	};

	return (
		<div className={styles.container}>
			<h1>My Todos</h1>

			<Input
				value={searchTerm}
				onChange={(e) => setSearchTerm(e.target.value)}
				placeholder="Поиск по делам..."
				className={styles.input}
			/>

			<div className={styles.todos}>
				<Input
					value={text}
					onChange={(e) => setText(e.target.value)}
					placeholder="Добавить новое дело...."
					className={styles.input}
				/>
				<Button onClick={addTodoList} className={styles.button}>
					добавить задачу
				</Button>
			</div>

			<TodoList
				todos={todos}
				editingId={editingId}
				editText={editText}
				setEditText={setEditText}
				startEdit={startEdit}
				saveEdit={saveEdit}
				deleteTodo={deleteTodo}
				highlightText={highlightText}
				searchTerm={searchTerm}
			/>

			<SortButton
				todos={todos}
				setTodos={setTodos}
				isSorted={isSorted}
				setIsSorted={setIsSorted}
			/>
		</div>
	);
};
