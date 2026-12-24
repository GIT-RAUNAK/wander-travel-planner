import "../componentsCSS/Explore.css";
import { destinations } from "../data/destinations";

import DestinationCard from "../componentsJSX/DestinationCard";
import ExploreHeading from "../componentsJSX/ExploreHeading";
import ExploreSearch from "../componentsJSX/ExploreSearch";
import Header from "../componentsJSX/Header";

const Explore = () => {
  return (
    <div id="Explore">
        <Header variant='explore'/>
        <ExploreHeading />
        <ExploreSearch />
        <div style={{ marginTop: "32px" }}>
          <DestinationCard destination={destinations[4]} isActive={false} onClick={()=>{console.log("Queenstown card clicked")}}/>
        </div>
    </div>
  )
}

export default Explore