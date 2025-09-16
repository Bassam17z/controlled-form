export default function TextArea({
  id,
  name,
  label,
  placeholder,
  rows = 4,
  required,
  value,
  onChange
}) {
  return (
    <div className="input-field">
      <label htmlFor={id}>{label}</label>
      <textarea
        id={id}
        name={name}
        rows={rows}
        placeholder={placeholder}
        required={required}
        className="textarea"
        value={value}
        onChange={onChange}
      />
    </div>
  );
}
