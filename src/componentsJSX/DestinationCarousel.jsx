import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { HiMiniChevronLeft, HiMiniChevronRight } from "react-icons/hi2";
import { destinations as defaultDestinations } from "../data/destinations";
import DestinationCard from "./DestinationCard";
import "../componentsCSS/DestinationCarousel.css";

// Mathematically solved concave 3D theater arc poses for perspective: 1100px,
// card width: 236px, enforcing an exact 26px projected visual gap between every pair.
const SLOT_POSES = [
    { x: 0, z: -140, rotY: 0, opacity: 1, zIndex: 10 },
    { x: 260, z: -90, rotY: -10, opacity: 1, zIndex: 9 },
    { x: 508, z: -10, rotY: -19, opacity: 1, zIndex: 8 },
    { x: 742, z: 95, rotY: -26, opacity: 0.96, zIndex: 7 },
    { x: 970, z: 210, rotY: -32, opacity: 0, zIndex: 6 },
];

// Only mount cards within ±4 slots of the active index (9 DOM nodes even for 50 places).
const MAX_RENDERED_OFFSET = 4;
const MAX_INTERACTIVE_OFFSET = 3;
const WHEEL_COOLDOWN_MS = 320;
const DESIGN_VIEWPORT_WIDTH = 1440;

const getCircularOffset = (index, activeIndex, total) => {
    let diff = index - activeIndex;
    const half = total / 2;

    if (diff > half) diff -= total;
    if (diff < -half) diff += total;

    return diff;
};

const getStageScale = (width, height) => {
    // Scale uniformly by width (and gently by short heights) so the arc fits inside 100dvh.
    const widthScale = width / DESIGN_VIEWPORT_WIDTH;
    const heightScale = height / 760;
    return Math.min(1.08, Math.max(0.68, Math.min(widthScale, heightScale)));
};

const DestinationCarousel = ({
    items = defaultDestinations,
    activeIndex: controlledIndex,
    onChangeIndex,
    onSelectActive,
    initialIndex = 4,
}) => {
    const total = items.length;
    const isControlled = controlledIndex !== undefined;
    const [internalIndex, setInternalIndex] = useState(() =>
        total > 0 ? Math.min(initialIndex, total - 1) : 0
    );

    const activeIndex = isControlled ? controlledIndex : internalIndex;

    const [stageScale, setStageScale] = useState(() =>
        typeof window === "undefined"
            ? 1
            : getStageScale(window.innerWidth, window.innerHeight)
    );

    const lastWheelRef = useRef(0);

    useEffect(() => {
        const handleResize = () =>
            setStageScale(getStageScale(window.innerWidth, window.innerHeight));
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    const setIndex = useCallback(
        (nextIndex) => {
            if (total === 0) return;
            const normalized = ((nextIndex % total) + total) % total;
            if (!isControlled) {
                setInternalIndex(normalized);
            }
            onChangeIndex?.(normalized);
        },
        [isControlled, onChangeIndex, total]
    );

    const stepBy = useCallback(
        (delta) => {
            if (total <= 1) return;
            setIndex(activeIndex + delta);
        },
        [activeIndex, setIndex, total]
    );

    const visibleSlides = useMemo(() => {
        if (total === 0) return [];
        const slides = [];

        for (let index = 0; index < total; index += 1) {
            const offset = getCircularOffset(index, activeIndex, total);
            if (Math.abs(offset) <= MAX_RENDERED_OFFSET) {
                slides.push({
                    destination: items[index],
                    index,
                    offset,
                });
            }
        }

        return slides;
    }, [activeIndex, items, total]);

    const handleKeyDown = (event) => {
        if (event.key === "ArrowLeft") {
            event.preventDefault();
            stepBy(-1);
        } else if (event.key === "ArrowRight") {
            event.preventDefault();
            stepBy(1);
        }
    };

    const handleWheel = (event) => {
        // Respond to horizontal trackpad swipes without hijacking vertical page scroll.
        if (Math.abs(event.deltaX) <= Math.abs(event.deltaY) || Math.abs(event.deltaX) < 18) {
            return;
        }
        const now = Date.now();
        if (now - lastWheelRef.current < WHEEL_COOLDOWN_MS) return;

        lastWheelRef.current = now;
        stepBy(event.deltaX > 0 ? 1 : -1);
    };

    if (total === 0) {
        return (
            <section className="destination-carousel-empty" aria-live="polite">
                <p>No destinations found.</p>
            </section>
        );
    }

    const INDICATOR_OFFSETS = [-2, -1, 0, 1, 2];

    return (
        <section
            className="destination-carousel"
            aria-roledescription="carousel"
            aria-label="Featured destinations"
            tabIndex={0}
            onKeyDown={handleKeyDown}
            onWheel={handleWheel}
        >
            <div
                className="carousel-stage"
                style={{ transform: `scale(${stageScale})` }}
            >
                {visibleSlides.map(({ destination, index, offset }) => {
                    const absOffset = Math.abs(offset);
                    const poseIndex = Math.min(absOffset, SLOT_POSES.length - 1);
                    const pose = SLOT_POSES[poseIndex];
                    const direction = offset < 0 ? -1 : 1;

                    const translateX = offset === 0 ? 0 : direction * pose.x;
                    const translateZ = pose.z;
                    const rotateY = offset === 0 ? 0 : direction * pose.rotY;

                    const slideStyle = {
                        transform: `translate(-50%, -50%) translate3d(${translateX}px, 0, ${translateZ}px) rotateY(${rotateY}deg)`,
                        opacity: pose.opacity,
                        zIndex: pose.zIndex,
                        pointerEvents: absOffset <= MAX_INTERACTIVE_OFFSET ? "auto" : "none",
                    };

                    return (
                        <div
                            key={destination.id}
                            className="carousel-slide"
                            style={slideStyle}
                            aria-hidden={absOffset > 2}
                        >
                            <DestinationCard
                                destination={destination}
                                isActive={index === activeIndex}
                                onClick={
                                    onSelectActive
                                        ? () => onSelectActive(destination)
                                        : undefined
                                }
                            />
                        </div>
                    );
                })}
            </div>

            <div className="carousel-controls">
                <button
                    type="button"
                    className="carousel-nav-button"
                    onClick={() => stepBy(-1)}
                    aria-label="Previous destination"
                    disabled={total <= 1}
                >
                    <HiMiniChevronLeft />
                </button>

                <div className="carousel-indicator" aria-label="Jump nearby destinations">
                    {INDICATOR_OFFSETS.map((step) => {
                        const targetIndex = (activeIndex + step + total) % total;
                        const targetName = items[targetIndex]?.name ?? "";
                        const isCenter = step === 0;
                        const isEdge = Math.abs(step) === 2;

                        return (
                            <button
                                key={step}
                                type="button"
                                className={`carousel-dot ${isCenter ? "is-active" : ""} ${isEdge ? "is-edge" : ""}`}
                                onClick={() => setIndex(targetIndex)}
                                aria-label={
                                    isCenter
                                        ? `${targetName} (current)`
                                        : `View ${targetName}`
                                }
                                aria-current={isCenter ? "true" : undefined}
                            />
                        );
                    })}
                </div>

                <button
                    type="button"
                    className="carousel-nav-button"
                    onClick={() => stepBy(1)}
                    aria-label="Next destination"
                    disabled={total <= 1}
                >
                    <HiMiniChevronRight />
                </button>
            </div>
        </section>
    );
};

export default DestinationCarousel;
