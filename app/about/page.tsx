export default function About() {
  return <main className="page">
    <p className="kicker">OUR FOUNDER</p>
    <h1>Built from a nurse&apos;s journey across borders.</h1>
    <div className="about-grid">
      <img src="/shailadi-gupta.jpg" alt="Shailadi Gupta, founder of Kindshell Global"/>
      <div>
        <h2>Shailadi Gupta</h2>
        <p>RN · Educator · Leader · Entrepreneur · Mentor</p>
        <p>Shailadi&apos;s journey from India to Canada made one thing clear: nurses deserve more than information. They need context, confidence and a community that sees their potential. She founded Kindshell in 2017 to make that support accessible to nurses everywhere.</p>
        <p>Today, Kindshell brings together clinical education, leadership development and global career guidance for a profession that changes lives every day.</p>
      </div>
    </div>
    <section className="section no-pad">
      <p className="kicker">IN THE FIELD</p>
      <h2>Teaching, speaking and building what&apos;s next.</h2>
      <div className="gallery">
        <img src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80" alt="Speaking engagement"/>
        <img src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80" alt="Healthcare discussion"/>
        <img src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=800&q=80" alt="Professional community"/>
      </div>
    </section>
  </main>;
}
