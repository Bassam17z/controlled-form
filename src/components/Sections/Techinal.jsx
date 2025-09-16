import CheckboxField from "../Form components/CheckBoxFIeld";
import InputField from "../Form components/Input";

export default function Technical({osHandler,screenShotHandler,os,screenshotAttached}) {
  return (
    <>
      <InputField label="OS" type="text" id="OS" name="os" value={os} onChange={osHandler} />
      <CheckboxField id="screenShot" label="attached screenshot" value={screenshotAttached} name="screenShot" onChange={screenShotHandler} />
    </>
  );
}
