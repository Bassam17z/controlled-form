import DropDown from "./DropDownList.jsx";
import Input from "./Input.jsx";
import CheckboxField from "./CheckBoxFIeld.jsx";
import Button from "../UI/Button.jsx";
import { useState } from "react";
import {
  validateRequired,
  validateEmail,
  validateCreditCard,
} from "../../assets/validation/validation.js";
import BillingSection from "../Sections/BillingSection.jsx";
import Technical from "../Sections/Techinal.jsx";
import Account from "../Sections/Account.jsx";

export default function Form() {
  const initialForm = {
    type: "billing",
    billing: {
      invoiceNumber: "",
      paymentMethod: "",
      creditCard: "",
      paypal: "",
    },
    technical: {
      os: "",
      screenshotAttached: false,
    },
    account: {
      username: "",
      accountStatus: "",
      reason: "",
    },
    name: "",
    email: "",
    terms: false,
  };

  const [form, setForm] = useState(initialForm);
  const [touched, setTouched] = useState({});
  const [errors, setError] = useState({});
  const TYPE_OPTIONS = [
    { value: "billing", label: "Billing" },
    { value: "techincal", label: "Technical" },
    { value: "account", label: "Account" },
  ];
  function handleSubmit(event) {
    event.preventDefault();
    const newErrors = {};
    newErrors.name = validateRequired(form.name);
    newErrors.email = validateEmail(form.email);
    console.log("form data", form);
    setForm(initialForm);
    event;
    if (!form.terms) newErrors.terms = "You must accept the terms";
    Object.keys(newErrors).forEach(
      (key) => newErrors[key] === null && delete newErrors[key]
    );
    if (Object.keys(newErrors).length > 0) {
      setError(newErrors);
      return;
    }
    setError({});
    localStorage.setItem("formData", JSON.stringify(form));
    console.log("sign in completed");
    event.currentTarget.reset();
  }
  function MainHandler(e) {
    setForm((prev) => ({ ...prev, type: e.target.value }));
  }
  function paymentHandler(e) {
    const value = e.target.value;
    setForm((prev) => ({
      ...prev,
      billing:
        value === "credit-card"
          ? { ...prev.billing, paymentMethod: value, paypal: "" }
          : { ...prev.billing, paymentMethod: value, creditCard: "" },
    }));
    setError((prev) => ({
      ...prev,
      ...(value === "credit-card"
        ? { paypal: undefined }
        : { creditCard: undefined }),
    }));
  }

  function handlePaypalEmailChange(e) {
    const val = e.target.value;
    setForm((prev) => ({ ...prev, billing: { ...prev.billing, paypal: val } }));
    setError((prev) => ({ ...prev, paypal: validateEmail(val) }));
  }

  function handleCardNumberChange(e) {
    const val = e.target.value;
    setForm((prev) => ({
      ...prev,
      billing: { ...prev.billing, creditCard: val },
    }));
    setError((prev) => ({ ...prev, creditCard: validateCreditCard(val) }));
  }

  function handleInvoiceChange(e) {
    const val = e.target.value;
    setForm((prev) => ({
      ...prev,
      billing: { ...prev.billing, invoiceNumber: val },
    }));
  }
  function AccountStatusHandler(e) {
    const value = e.target.value;
    setForm((prev) => ({
      ...prev,
      account: {
        ...prev.account,
        accountStatus: value,
      },
    }));
  }
  function accountOsHandler(e) {
    const val = e.target.value;
    setForm((prev) => ({
      ...prev,
      technical: { ...prev.technical, os: val },
    }));
  }

  function accountScreenshotHandler(e) {
    const checked = e.target.checked;
    setForm((prev) => ({
      ...prev,
      technical: { ...prev.technical, screenshotAttached: checked },
    }));
  }
  function accountUsernameHandler(e) {
    const val = e.target.value;
    setForm((prev) => ({
      ...prev,
      account: { ...prev.account, username: val },
    }));
  }
  function reasonHandler(e) {
    const val = e.target.value;
    setForm((prev) => ({
      ...prev,
      account: { ...prev.account, reason: val },
    }));
  }
  return (
    <div className="form-container">
      <form onSubmit={handleSubmit} noValidate>
        <h2>Welcome to our form</h2>
        <p>We need you to fill some data for us please</p>

        <div className="input-row">
          <div className="field">
            <Input
              id="name"
              name="name"
              label="Name"
              required
              value={form.name}
              onChange={(e) => {
                const val = e.target.value;
                setForm((f) => ({ ...f, name: val }));
                setError((errs) => ({ ...errs, name: validateRequired(val) }));
              }}
              className={errors.name ? "error-field" : ""}
            />
            {errors.name && <p className="error">{errors.name}</p>}
          </div>

          <div className="field">
            <Input
              id="email"
              name="email"
              type="email"
              label="Email"
              required
              value={form.email}
              onChange={(e) => {
                const val = e.target.value;
                setForm((f) => ({ ...f, email: val }));
                setError((errs) => ({ ...errs, email: validateEmail(val) }));
              }}
              className={errors.email ? "error-field" : ""}
            />
            {errors.email && <p className="error">{errors.email}</p>}
          </div>
        </div>

        <div>
          <DropDown
            id="type"
            label="select your type"
            name="type"
            options={TYPE_OPTIONS}
            value={form.type}
            onChange={MainHandler}
          />
          {form.type === "billing" && (
            <BillingSection
              paymentType={form.billing.paymentMethod}
              onPaymentChange={paymentHandler}
              invoiceNumber={form.billing.invoiceNumber}
              creditCard={form.billing.creditCard}
              paypal={form.billing.paypal}
              onInvoiceChange={handleInvoiceChange}
              onCardChange={handleCardNumberChange}
              onPaypalChange={handlePaypalEmailChange}
              errors={errors}
            />
          )}
          {form.type === "techincal" && (
            <Technical
              os={form.technical.os}
              screenshotAttached={form.technical.screenshotAttached}
              osHandler={accountOsHandler}
              screenShotHandler={accountScreenshotHandler}
            />
          )}
          {form.type === "account" && (
            <Account
              accountStatus={form.account.accountStatus}
              username={form.account.username}
              reason={form.account.reason} 
              StatusChange={AccountStatusHandler}
              usernameHandler={accountUsernameHandler}
              AccountReasonHandler={reasonHandler}  
            />
          )}

          <CheckboxField
            id="terms"
            name="terms"
            value="accepted"
            label="I agree to the terms and conditions"
            required
            checked={form.terms}
            onChange={(e) => {
              const next = e.target.checked;
              setForm((f) => ({ ...f, terms: next }));

              if (touched.terms) {
                setError((errs) => ({
                  ...errs,
                  terms: next ? undefined : "You must accept the terms",
                }));
              }
            }}
            onBlur={() => {
              setTouched((t) => ({ ...t, terms: true }));
              const msg = form.terms ? undefined : "You must accept the terms";
              setError((errs) => ({ ...errs, terms: msg }));
            }}
          />

          {touched.terms && errors.terms && (
            <p className="error">{errors.terms}</p>
          )}
        </div>
        <Button />
      </form>
    </div>
  );
}
