import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Act() {
  const navigate = useNavigate();
  
    const [modalOpen, setModalOpen] = useState(false);
    const [modalData, setModalData] = useState({
      src: "",
      alt: "",
      title: "",
      desc: "",
      link: ""
    });
  
    const bgImages = [
      "url('/images/pinkscallopbg.PNG')",
      "url('/images/1.png')",
      "url('/images/2.png')",
      "url('/images/3.png')",
      "url('/images/pinkscallopbg.PNG')"
    ];
    const [bgIndex, setBgIndex] = useState(0);
  
    const openModal = (img) => {
      setModalData({
        src: img.src,
        alt: img.alt,
        title: img.dataset.title,
        desc: img.dataset.description,
        link: img.dataset.link || ""
      });
      setModalOpen(true);
    };
  
    const closeModal = () => setModalOpen(false);
  
    const cycleBackground = () => {
      setBgIndex((prev) => (prev + 1) % bgImages.length);
    };

    return (
      <div className="portfolio-body"
        style={{ backgroundImage: bgImages[bgIndex] }}>

        <div className="container-fluid">
        <div className="navbar-brand">
            <span
            className="name"
            id="portfolio-section"
            onClick={cycleBackground}
            style={{ cursor: "pointer" }}
          >⋆.˚✮⋆ yomiyuarts. | ANIMATIONS</span>
          </div>

          <div className="navbar-nav">
            <button onClick={() => navigate("/")} className="contactbutt">HOMEPAGE</button>
          </div>
        </div>

        <div className="gallery">
            <img src="/images/acting.gif"
  data-title="MELDA" 
  data-description="My supporting role as 'Melda' from my Senior High School final project titled 'Sawimpalad'."
  data-link="https://drive.google.com/file/d/1pZjAFwqsp7q16PUvFwi-OqkjfUGdIke3/view?usp=sharing"
  onClick={(e) => openModal(e.target)} />

  <img src="/images/pahimakas.PNG"
  data-title="VIVIAN QUINTO" 
  data-description="My role in our final project for our finals in Storyboard and Scriptwriting course titled 'Pahimakas'. Additonally, I co-directed, wrote and edited the Film"
  data-link="https://drive.google.com/file/d/1Lqq8anNd55K5sSnIjIaTgi0SCcMzmbtz/view?usp=drive_link"
  onClick={(e) => openModal(e.target)} />

  <img src="/images/nannymcphee.jpg"
  data-title="NANNY MCPHEE" 
  data-description="Won Champion for the Character Impersonation Contest as Nanny McPhee."
  onClick={(e) => openModal(e.target)} />

  <img src="/images/sagala.jpg"
  data-title="SAGALA SA KULTURA" 
  data-description="Was the Head Production Designer for our documentary titled 'Sagala sa Kultura'."
  onClick={(e) => openModal(e.target)} />

  <img src="/images/Calixto.jpg"
  data-title="CALIXTO" 
  data-description="My role in our Theatre play titled 'Bababa ba?'"
  onClick={(e) => openModal(e.target)} />
</div>

 {/* Modal */}
      {modalOpen && (
        <div
          className="modal"
          style={{ display: "flex" }}
          onClick={(e) => e.target.className === "modal" && closeModal()}
        >
          <div className="modal-content">
            <span className="close-btn" onClick={closeModal}>&times;</span>
            <img id="modal-img" src={modalData.src} alt={modalData.alt} />
            <h2 id="modal-title">{modalData.title}</h2>
            <p id="modal-desc">{modalData.desc}</p>

            {/* Watch button only shows if link exists */}
            {modalData.link && (
              <a
                href={modalData.link}
                target="_blank"
                rel="noopener noreferrer"
                className="watch-btn"
              >
                Watch
              </a>
            )}
          </div>
        </div>
      )}
    </div>
  );
}