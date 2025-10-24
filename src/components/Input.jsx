export const Input = ({
	value = '',
	onChange,
	placeholder = '',
	className = '',
	readOnly = false,
}) => {
	return (
		<input
			type="text"
			value={value}
			onChange={onChange}
			placeholder={placeholder}
			className={className}
			readOnly={readOnly || !onChange}
		/>
	);
};
