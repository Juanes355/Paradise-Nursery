
function AboutUs({ onStart }) {
  return (
    <div className="landing-page">
      <div className="landing-content">
        <h1>Paradise Nursery</h1>

        <h2>Bring Nature Into Your Home</h2>

        <p>
          Welcome to Paradise Nursery, your destination for beautiful
          indoor plants. We believe that plants bring life, peace
          and happiness to every space.
        </p>

        <p>
          Discover our collection of indoor plants and find
          the perfect green companion for your home.
        </p>

        <button onClick={onStart}>
          Get Started
        </button>
      </div>
    </div>
  );
}

export default AboutUs;
