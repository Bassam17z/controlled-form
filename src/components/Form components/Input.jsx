export default function InputField({
  id,
  name,
  type = "text",
  label,
  required,
  className,
  value,
  onChange,
  onBlur,
}) {
  return (
    <div className="input-field">
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        name={name}
        type={type}
        required={required}
        className={className}
        onBlur={onBlur}
        onChange={onChange}
        value={value}
      />
    </div>
  );
}
