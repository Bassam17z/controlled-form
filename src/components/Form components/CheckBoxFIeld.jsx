export default function CheckboxField({ id, name, value, label, required,checked,onChange,onBlur }) {
  return (
    <label className="checkbox" htmlFor={id}>
      <input
        type="checkbox"
        id={id}
        name={name}
        value={value}
        required={required}
        checked={checked}
        onChange={onChange}
        onBlur={onBlur}
      />
      {label}
    </label>
  );
}