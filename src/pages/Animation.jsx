import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Animation() {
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

          <img src="/images/catdood.GIF"
            data-title="MAGES GENERAL ASSEMBLY INTRODUCTION ANIMATION" 
            data-description="A short animation made for the MAGES General Assembly introduction."
            onClick={(e) => openModal(e.target)}
            />

          <img src="/images/sack.GIF"
            data-title="WELL THAT SACKS" 
            data-description="An output for my Advanced 2D Animation Course."
            onClick={(e) => openModal(e.target)}
            />

            <img src="/images/mageslogo.gif"
            data-title="MAGES LOGO ANIMATION" 
            data-description="A logo animation made for the Student professional organization Multimedia Animators and Game developers for Entertainment Society (MAGES)"
            onClick={(e) => openModal(e.target)}
            />

          <img src="/images/putiklika.png"
            data-title="PUTIK-LIKA" 
            data-description="My animatic for my final project in Lighting and Effects course."
            data-link="https://drive.google.com/file/d/1XRHTCsCytKAkPPia9hB-ZTftyveCFRyJ/view?usp=sharing"
            onClick={(e) => openModal(e.target)}
            />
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
