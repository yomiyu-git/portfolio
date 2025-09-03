import { useState } from "react";

export default function ContactMe() {
  const [showAlert, setShowAlert] = useState(false);

  const showCustomAlert = () => setShowAlert(true);

  const closeAlert = () => setShowAlert(false);

  const handleSubmit = (e) => {
    e.preventDefault();  
    showCustomAlert();  
  };

  return (
    <div className="contact-me">
      <div>
        <h1 id="contact">CONTACT ME.</h1>
        <h2>Interested with working with me?</h2>
        <h3>Send me a message through here!</h3>

        {/* Use handleSubmit here */}
        <form onSubmit={handleSubmit}>
          <label htmlFor="fname">Full Name</label><br />
          <input type="text" id="fname" name="fname" placeholder="Input your name here" /><br />

          <label htmlFor="lname">E-mail Address</label><br />
          <input type="email" id="lname" name="lname" placeholder="Input your E-mail here" /><br />

          <label htmlFor="message">Message</label><br />
          <textarea
            className="message"
            id="message"
            name="message"
            placeholder="Type your message here"
          ></textarea><br />

          <input type="submit" value="Submit" />
        </form>

        {showAlert && (
          <div className="custom-alert">
            <h3>YomiyuArts says:</h3>
            <p>Thank you for sending a message! I will get back to you!</p>
            <button onClick={closeAlert}>OK</button>
          </div>
        )}
      </div>

      <img src="/images/selfsona.png" alt="Self-portrait" />
    </div>
  );
}
