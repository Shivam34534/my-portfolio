function Contact() {
  return (
    <section style={{ padding: "2rem", backgroundColor: "#f0f0f0" }}>
      <h2>Contact Me</h2>
      <form>
        <div>
          <label>Name:</label>
          <input type="text" placeholder="Your name" />
        </div>
        <div>
          <label>Email:</label>
          <input type="email" placeholder="your@email.com" />
        </div>
        <div>
          <label>Message:</label>
          <textarea placeholder="Say hello!" />
        </div>
        <button type="submit">Send</button>
      </form>
    </section>
  );
}

export default Contact;
