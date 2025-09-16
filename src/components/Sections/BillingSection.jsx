import DropDown from "../Form components/DropDownList";
import InputField from "../Form components/Input";
const Billing_options = [
  { value: "credit-card", label: "Credit-card" },
  { value: "paypal", label: "PayPal" },
];
export default function BillingSection({
  paymentType,
  onPaymentChange,
  invoiceNumber,
  creditCard,
  paypal, 
  onInvoiceChange,
  onCardChange,
  onPaypalChange,
  errors = {}, 
}) {
  return (
    <>
      <InputField
        id="invoice-number"
        name="invoiceNumber"
        type="number"
        label="invoice number"
        required
        value={invoiceNumber} 
        onChange={onInvoiceChange}
      />

      <DropDown
        label="payment mehtod"
        options={Billing_options}
        id="payment"
        name="paymentMethod"
        value={paymentType} 
        onChange={onPaymentChange}
      />

      {paymentType === "credit-card" && (
        <>
          <InputField
            id="credit-card-number"
            name="creditCard"
            type="number"
            label="credit card"
            required
            value={creditCard} 
            onChange={onCardChange}
          />
          {errors.creditCard && <p className="error">{errors.creditCard}</p>}
        </>
      )}

      {paymentType === "paypal" && (
        <>
          <InputField
            id="paypal-email"
            name="paypal"
            type="email"
            label="paypal"
            required
            value={paypal}
            onChange={onPaypalChange}
          />
          {errors.paypal && <p className="error">{errors.paypal}</p>}
        </>
      )}
    </>
  );
}
