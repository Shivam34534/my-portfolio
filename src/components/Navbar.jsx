function Navbar({ onHomeClick, onAboutClick, onProjectsClick, onContactClick }) {
  return (
    <nav>
      <h1>Shivam's Portfolio</h1>
      <ul>
        <li onClick={onHomeClick}>Home</li>
        <li onClick={onAboutClick}>About</li>
        <li onClick={onProjectsClick}>Projects</li>
        <li onClick={onContactClick}>Contact</li>
      </ul>
    </nav>
  );
}

export default Navbar;