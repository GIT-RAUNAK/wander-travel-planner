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
        <DestinationCard destination={destinations[45]} isActive={false} onClick={()=>{console.log("Paris card clicked")}}/>
    </div>
  )
}

export default Explore