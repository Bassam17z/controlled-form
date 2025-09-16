import ImgLogo from "../../assets/logo.jpg";

export default function Header() {
  return (
    <header className="header">
      <h2 className="header-title">My First Form</h2>
      <img src={ImgLogo} alt="form logo" className="header-logo" />
    </header>
  );
}
