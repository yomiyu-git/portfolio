import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Art() {
  const navigate = useNavigate();

   const [modalOpen, setModalOpen] = useState(false);
  const [modalData, setModalData] = useState({
    src: "",
    alt: "",
    title: "",
    desc: ""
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
      desc: img.dataset.description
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
          >⋆.˚✮⋆ yomiyuarts. | ILLUSTRATIONS</span>
        </div>

        <div className="navbar-nav">
            <button onClick={() => navigate("/")} className="contactbutt">HOMEPAGE</button>

        </div>
    </div>

<div className="gallery">
  <img src="/images/draw.PNG"
  data-title="FURINA"
  data-description="The character from the game Genshin Impact, solemnly looking down as she remembers her purpose in life."
  onClick={(e) => openModal(e.target)}
  />

  <img src="/images/Illustrations.PNG"
  data-title="PERFORMER'S CHEER"
  data-description="Lynette from the game Genshin Impact showing to be having a successful magical performace in front of a wavering crowd." 
  onClick={(e) => openModal(e.target)}
  />

  <img src="/images/illus.png"
  data-title="SHARING OF HOPE"
  data-description="This artwork reflects the theme of 'Lika na, Likha pa ng Obra, celebrating Filipino resilience, progress, and community spirit. It portrays three generations
of women — an elder sharing an old photograph with her daughter and granddaughter. The warm, golden light symbolizes hope and optimism, while the setting, filled with books and family photos, highlights deep-rooted traditions.
The passing of stories between generations represents how past achievements inspire future aspirations. This moment beautifully captures the Filipino values of unity, collaboration, and the determination to keep moving forward together as a nation."
onClick={(e) => openModal(e.target)}
/>

  <img src="/images/art4.png"
  data-title="PEOPLE ENJOYING ART"
  data-description="A group of people enjoying the art of Artists all around the world."
  onClick={(e) => openModal(e.target)}
  />

  <img src="/images/miku.PNG"
  data-title="MER-MIKU"
  data-description="A mermaid rendition of Hatsune Miku."
  onClick={(e) => openModal(e.target)}
  />

  <img src="/images/migohara.PNG"
  data-title="MIGUEL O'HARA (SPIDERMAN 2099)"
  data-description="A portrait of Miguel O'Hara from Spider-man: Across the Spiderverse, also known as Spider-Man 2099."
  onClick={(e) => openModal(e.target)}
  />

  <img src="/images/art5.png"
  data-title="MEANT TO BE"
  data-description="A submission for BBNO$ a Canadian rapper and singer art contest for the album cover of Meant to Be, at the time, his newest single."
  onClick={(e) => openModal(e.target)}
  />

  <img src="/images/gelphie.PNG"
  data-title="ELPHABA AND GLINDA"
  data-description="A fan art piece depicting the iconic duo from the musical Wicked."
  onClick={(e) => openModal(e.target)}
  />

  <img src="/images/ninao.PNG"
  data-title="3RD YEAR"
  data-description="Artwork dedicated to me and my beloved partner, for our 3rd year anniversary."
  onClick={(e) => openModal(e.target)}
  />

</div>

   {/* Modal */}
      {modalOpen && (
        <div
          className="modal"
          style={{
            display: "flex"
          }}
          onClick={(e) => e.target.className === "modal" && closeModal()}
        >
          <div className="modal-content">
            <span className="close-btn" onClick={closeModal}>
              &times;
            </span>
            <img id="modal-img" src={modalData.src} alt={modalData.alt} />
            <h2 id="modal-title">{modalData.title}</h2>
            <p id="modal-desc">{modalData.desc}</p>
          </div>
        </div>
      )}
    </div>

  );
}
