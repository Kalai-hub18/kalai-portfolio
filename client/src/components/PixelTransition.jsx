import { useRef, useState } from "react";
import { gsap } from "gsap";

const PixelTransition = ({
    firstContent,
    secondContent,
    gridSize = 12,
    pixelColor = "#ffffff",
    once = false,
    animationStepDuration = 0.4,
    className = "",
}) => {
    const containerRef = useRef(null);
    const pixelGridRef = useRef(null);
    const [isSecondContent, setIsSecondContent] = useState(false);
    const [hasAnimated, setHasAnimated] = useState(false);

    const createPixelGrid = () => {
        const grid = [];
        for (let i = 0; i < gridSize * gridSize; i++) {
            grid.push(
                <div
                    key={i}
                    className="pixel"
                    style={{
                        backgroundColor: pixelColor,
                        opacity: 0,
                        transform: "scale(0)",
                    }}
                />
            );
        }
        return grid;
    };

    const animatePixels = (show) => {
        if (!pixelGridRef.current) return;

        const pixels = pixelGridRef.current.querySelectorAll(".pixel");
        const shuffledPixels = gsap.utils.shuffle([...pixels]);

        if (show) {
            // First, show all pixels
            gsap.to(shuffledPixels, {
                opacity: 1,
                scale: 1,
                duration: animationStepDuration,
                stagger: {
                    each: animationStepDuration / (gridSize * gridSize),
                    from: "random",
                },
                ease: "power2.out",
                onComplete: () => {
                    setIsSecondContent(true);
                    // Then hide them to reveal second content
                    gsap.to(shuffledPixels, {
                        opacity: 0,
                        scale: 0,
                        duration: animationStepDuration,
                        stagger: {
                            each: animationStepDuration / (gridSize * gridSize),
                            from: "random",
                        },
                        ease: "power2.in",
                        delay: 0.1,
                    });
                },
            });
        } else {
            // Reverse animation
            gsap.to(shuffledPixels, {
                opacity: 1,
                scale: 1,
                duration: animationStepDuration,
                stagger: {
                    each: animationStepDuration / (gridSize * gridSize),
                    from: "random",
                },
                ease: "power2.out",
                onComplete: () => {
                    setIsSecondContent(false);
                    gsap.to(shuffledPixels, {
                        opacity: 0,
                        scale: 0,
                        duration: animationStepDuration,
                        stagger: {
                            each: animationStepDuration / (gridSize * gridSize),
                            from: "random",
                        },
                        ease: "power2.in",
                        delay: 0.1,
                    });
                },
            });
        }
    };

    const handleMouseEnter = () => {
        if (once && hasAnimated) return;
        animatePixels(true);
        if (once) setHasAnimated(true);
    };

    const handleMouseLeave = () => {
        if (once) return;
        animatePixels(false);
    };

    return (
        <div
            ref={containerRef}
            className={`pixel-transition-container ${className}`}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            style={{
                position: "relative",
                overflow: "hidden",
                cursor: "pointer",
            }}
        >
            {/* First Content */}
            <div
                className="content-layer"
                style={{
                    position: "absolute",
                    inset: 0,
                    opacity: isSecondContent ? 0 : 1,
                    transition: "opacity 0.1s",
                }}
            >
                {firstContent}
            </div>

            {/* Second Content */}
            <div
                className="content-layer"
                style={{
                    position: "absolute",
                    inset: 0,
                    opacity: isSecondContent ? 1 : 0,
                    transition: "opacity 0.1s",
                }}
            >
                {secondContent}
            </div>

            {/* Pixel Grid */}
            <div
                ref={pixelGridRef}
                className="pixel-grid"
                style={{
                    position: "absolute",
                    inset: 0,
                    display: "grid",
                    gridTemplateColumns: `repeat(${gridSize}, 1fr)`,
                    gridTemplateRows: `repeat(${gridSize}, 1fr)`,
                    zIndex: 10,
                    pointerEvents: "none",
                }}
            >
                {createPixelGrid()}
            </div>
        </div>
    );
};

export default PixelTransition;
