import '../App.css';
import { useNavigate } from "react-router-dom";
import ContactMe from "../components/ContactMe.jsx";

export default function AboutMe() {
  const navigate = useNavigate();

  return (
    <>
      <div className="container-fluid">
        <div className="navbar-brand">
          <span className="name">⋆.˚✮⋆ yomiyuarts.</span>
        </div>

        <div className="navbar-nav">
          <a className="nav-link" href="#Portfolio">PORTFOLIO</a>
          <a className="nav-link" href="#resume">RESUME</a>
          <a href="#contact" className="contactbutt">CONTACT</a>
        </div>
      </div>

        <div className="intro">
          <div className="inside-intro">
            <h1>Hello,</h1>
            <h1>I am Yomi!</h1>
            <p>
              I’m Naomi Vera Redondo — a passionate digital artist and aspiring animator.
              Drawing has been a part of me for as long as I can remember. 
              I’m known for my sharp attention to detail, my
              ability to bring complex designs to life with ease,
              and my speed and efficiency when given the time to focus.
              Creativity fuels me, and I strive to pour intention
              and personality into every piece I create.
            </p>
          </div>
          <div className="imageko">
            <img src="/images/faceko.png" alt="Yomi's Face" />
          </div>
        </div>

          <div className="pinkthing">
          <h1 id="Portfolio">GALLERY.</h1>
          
          <div className="car">
              <div className="card">
                <div className="fade-gallery">
          <img src="images/Illustrations.PNG" alt="Artwork 1" />
          <img src="images/illus.png" alt="Artwork 2" />
          <img src="images/draw.PNG" alt="Artwork 3" />
        </div>
              <div className="card-body">
                <h5 className="card-title">Illustrations</h5>
                <p className="card-text">
                  Here are some of my Digital illustrated Artworks, I have made over the years as an Artist.
                </p>
                <button onClick={() => navigate("/art")}>Go to Gallery</button>
              </div>
            </div>

            <div className="card">
              <div className="fade-gallery">
        <img src="images/mageslogo.gif" alt="Animations Logo" />
        <img src="images/sack.GIF" alt="Animations Logo" />
        <img src="images/catdood.GIF" alt="Animations Logo" />
        </div>
        <div className="card-body">
          <h5 className="card-title">Animations</h5>
          <p className="card-text">
            Here are some of my Animations, I have made for Organizations and College works.
          </p>
          <button onClick={() => navigate("/animations")}>Go to Gallery</button>
        </div>
      </div>

      <div className="card">
        <div className="fade-gallery">
        <img src="images/acting.gif" alt="Acting Performance" />
        <img src="images/pahimakas.PNG" alt="Acting Performance" />
        <img src="images/nannymcphee.jpg" alt="Acting Performance" />
        </div>
        <div className="card-body">
          <h5 className="card-title">Production</h5>
          <p className="card-text">
            Here are some of my Performances as an Actor throughout the years.
          </p>
          <button onClick={() => navigate("/act")}>Go to Gallery</button>
        </div>
      </div>
  </div>
</div>

<div className="resume" id="resume">
  <div className="resume-content">
    <img src="images/resume.PNG" id="resume" />
    <img src="images/starry.png" className="star" />
  </div>

<div className='resume-content2'>
  <div className="education">
        <h1>Education.</h1>
        <h2>✮ 2021-2023 Senior High School</h2>
        <h3>Eugenio Lopez Jr. Center for Media</h3>
        <h3>Arts Senior High School</h3>
        <h4>✮ Arts and Design Track</h4>
        <br></br>
        <h2>✮ 2023-Present College</h2>
        <h3>De La Salle Lipa</h3>
        <h3>Bachelor's Degree</h3>
        <h4>✮ Bachelor of Science in Entertainment and Multimedia Computing</h4>
        <h4>with specialization in Digital Animation</h4>
  </div>
  <div className="skills">
        <img src="images/iamNOTcodingthisin.PNG" alt="Skills" />
  </div>
  </div>
</div>

<div className='xperience'>
      <img src="images/faceko2.PNG" />
    <div className='experience'>
    <h1>Experiences.</h1>
            <h2>✮ 2019 - Present</h2>
            <h3>Freelance Artist</h3>
            <p>✮ Art Commissions - I have worked with various people
                from all over the world.</p>

            <h2>✮ 2024 - Present</h2>
            <h3>Clerical Assistant</h3>
            <p>✮ I am currently a college student at De La Salle Lipa,
                where I also serve as a clerical assistant (Working Scholar)
                in the College Registrar’s Office.</p>

            <h2>✮ 2025 - Present</h2>
            <h3>Head of Digital Animation</h3>
            <p>✮ Multimedia Animators and Game developers for Entertainment Society (MAGES)
                 - I currently serve and was one of the founding officers of MAGES, a student-led professional organization
                 for BS Entertainment and Multimedia Computing students.
            </p>

            <h2>✮ 2024 - 2025</h2>
            <h3>Head of Editing</h3>
            <p>✮ Les Lasallian Lumieres (LLL) - I previously served as the Head of Editing for
                 LLL, a student organization dedicated to supporting 
                 and empowering working scholars.</p>
    </div>
</div>

      <ContactMe />

    </>
  );
}
