export default function DropDown({
  value,
  options = [],
  onChange,
  label,
  name,
  id,
  required = false,
  disabled = false,
}) {
  return (
    <>
      <div className="input-field">
        <label htmlFor="label">{label}</label>
        <select
          id={id}
          name={name}
          required={required}
          value={value}
          className="select"
          onChange={onChange}
        >
          <option value="" disabled hidden>
            Select an option
          </option>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
    </>
  );
}
