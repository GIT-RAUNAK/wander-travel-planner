import "../componentsCSS/Explore.css";
import DestinationCarousel from "../componentsJSX/DestinationCarousel";
import ExploreHeading from "../componentsJSX/ExploreHeading";
import ExploreSearch from "../componentsJSX/ExploreSearch";
import Header from "../componentsJSX/Header";

const Explore = () => {
    return (
        <div id="Explore">
            <Header variant="explore" />
            <ExploreHeading />
            <ExploreSearch />
            <DestinationCarousel />
        </div>
    );
};

export default Explore;