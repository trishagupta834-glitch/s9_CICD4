import { Link } from "react-router-dom";


function About() {
  return (
    <>
      <div className="head">
        <Link to="/">Main</Link>
        <Link to="/home">Home</Link>
        <Link to="/about" className="active">About</Link>
        <Link to="/contact">Contact</Link>
      </div>

      <div className="about-container">
        <h1>About Me</h1>
        <p>
          This is the about page. Here you can write about yourself,
          your skills, or your journey 🚀
        </p>
      </div>
    </>
  );
}

export default About;
