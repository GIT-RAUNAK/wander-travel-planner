
import { SlLocationPin } from "react-icons/sl";
import "../componentsCSS/DestinationCard.css";

const DestinationCard = ({ destination, isActive, href, onClick }) => {

    const { id, name, country, region, image } = destination;
    const targetHref = href ?? `/destinations/${id}`;

    return (
        <a
            href={targetHref}
            className={`destination-card ${isActive ? "is-active" : ""}`}
            onClick={onClick}
            aria-label={`Explore ${name}, ${country}`}
            aria-current={isActive ? "true" : undefined}
        >
            <img
                src={image}
                alt={`${name}, ${country}`}
                className="destination-card-image"
                draggable={false}
            />

            <div className="destination-card-scrim" aria-hidden="true" />

            <div className="destination-card-info">

                <div className="destination-card-heading">
                    <SlLocationPin
                        className="destination-card-pin"
                        aria-hidden="true"
                    />

                    <span className="destination-card-name">
                        {name}
                    </span>
                </div>

                <span className="destination-card-location">
                    {country} · {region}
                </span>

            </div>

        </a>
    );
};

export default DestinationCard;
