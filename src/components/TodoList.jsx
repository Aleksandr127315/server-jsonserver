import { TodoItem } from './TodoItem';

export const TodoList = ({
	todos,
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
		<ul>
			{todos.map((todo) => (
				<TodoItem
					key={todo.id}
					todo={todo}
					editingId={editingId}
					editText={editText}
					setEditText={setEditText}
					startEdit={startEdit}
					saveEdit={saveEdit}
					deleteTodo={deleteTodo}
					highlightText={highlightText}
					searchTerm={searchTerm}
				/>
			))}
		</ul>
	);
};
