import CheckboxField from "./CheckBoxFIeld";

export default function CheckboxGroup({ legend, name }) {
  return (
    <fieldset className="checkbox-group">
      <legend>{legend}</legend>
      <CheckboxField id="google" name={name} value="google" label="Google" />
      <CheckboxField id="friend" name={name} value="friend" label="Referred by friend" />
      <CheckboxField id="other" name={name} value="other" label="Other" />
    </fieldset>
  );
}
