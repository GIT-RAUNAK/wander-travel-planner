import "../componentsCSS/Header.css"

const Header = ({variant}) => {
    return (
        <header id="header" className={`${variant}-header`}>
            <nav id="navbar">

                <div className="logo"></div>

                <div className="navigation-links-container">
                    <a href="/" className="home-button">HOME</a>
                    <a href="#explore" className="explore-button">EXPLORE</a>
                    <a href="#trip-planner" className="tripplanner-button">
                        TRIP PLANNER
                    </a>
                    <a href="#my-trips" className="mytrips-button">
                        MY TRIPS
                    </a>
                    <a href="#contact" className="contacts-button">
                        CONTACT
                    </a>
                </div>

            </nav>
        </header>
    );
};

export default Header;
