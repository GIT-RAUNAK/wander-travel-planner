import "../componentsCSS/Hero.css";

const Hero = () => {
    return (
        <section id="home" className="hero">

            {/* Hero Text Content */}
            <div id="hero-content">

                <h1>
                    Explore <br />
                    beyond <span className="highlight-gold">borders.</span>
                </h1>

                <div className="divider" aria-hidden="true"></div>

                <p>
                    Discover breathtaking destinations, plan memorable
                    journeys and turn your travel dreams into reality.
                </p>

            </div>

            {/* Call to Action */}
            <div id="hero-cta">

                <a href="#trip-planner" className="cta">

                    <span className="cta-icon">
                        <img
                            src="/assets/icons/right.png"
                            alt=""
                            className="cta-arrow"
                        />
                    </span>

                    <span className="cta-text">
                        PLAN YOUR TRIP
                    </span>

                </a>

            </div>

        </section>
    );
};

export default Hero;
