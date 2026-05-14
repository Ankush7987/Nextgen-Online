export default function Logo() {
  return (
    <a className="logo" href="#home" aria-label="NextGen Online home">
      <span className="logoMark" aria-hidden="true">
        <span className="logoLine" />
        <span className="logoDot dotOne" />
        <span className="logoDot dotTwo" />
        <span className="logoArrow" />
      </span>
      <span className="logoText">
        <strong>NEXTGEN</strong>
        <span>ONLINE</span>
        <small>DIGITAL SOLUTIONS</small>
      </span>
    </a>
  );
}
