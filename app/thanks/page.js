export default function Thanks() {
  return (
    <main className="thanksPage">
      <section className="thanksCard">
        <span className="no">MESSAGE RECEIVED</span>
        <h1>Thanks for<br/><em>reaching out.</em></h1>
        <p>Thanks for your note. You can browse the project archive while you’re here.</p>
        <div className="buttons"><a className="button" href="/projects">Explore projects ↗</a><a className="button alt" href="/">Back home</a></div>
      </section>
    </main>
  );
}
