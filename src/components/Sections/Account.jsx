import DropDown from "../Form components/DropDownList";
import InputField from "../Form components/Input";
import TextArea from"../Form components/TextArea"
export default function Account({
  accountStatus,
  username,
  reason,
  StatusChange,
  usernameHandler,
  AccountReasonHandler,
}) {
  const ACCOUNT_STATUS = [
    { value: "suspended", label: "Suspended" },
    { value: "active", label: "Active" },
  ];
  return (
    <>
      <InputField
        type="text"
        id="username"
        label="username"
        name="username"
        value={username}
        onChange={usernameHandler}
      />
      <DropDown
        id="accountStatus"
        name="accountStatus"
        options={ACCOUNT_STATUS}
        label="Account Status"
        value={accountStatus}
        onChange={StatusChange}
      />
      {accountStatus === "suspended" && (
        <TextArea
          placeholder="what's the reason"
          id="reason"
          name="reason"
          label="reason"
          value={reason}
          onChange={AccountReasonHandler}
        />
      )}
    </>
  );
}
