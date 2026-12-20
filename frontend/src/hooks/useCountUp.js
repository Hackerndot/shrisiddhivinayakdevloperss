import { useState, useEffect, useRef } from 'react';

/**
 * Custom hook for counting up animation
 * @param {number} end - The final number to count to
 * @param {number} duration - Duration of animation in milliseconds
 * @param {boolean} start - Trigger to start the animation
 * @returns {number} - Current count value
 */
export const useCountUp = (end, duration = 2000, start = false) => {
    const [count, setCount] = useState(0);
    const startTimeRef = useRef(null);
    const animationFrameRef = useRef(null);

    useEffect(() => {
        if (!start) {
            setCount(0);
            return;
        }

        startTimeRef.current = null;

        const animate = (timestamp) => {
            if (!startTimeRef.current) {
                startTimeRef.current = timestamp;
            }

            const progress = timestamp - startTimeRef.current;
            const percentage = Math.min(progress / duration, 1);

            // Easing function for smooth animation (easeOutQuad)
            const easeOut = 1 - Math.pow(1 - percentage, 3);
            const currentCount = Math.floor(easeOut * end);

            setCount(currentCount);

            if (percentage < 1) {
                animationFrameRef.current = requestAnimationFrame(animate);
            } else {
                setCount(end);
            }
        };

        animationFrameRef.current = requestAnimationFrame(animate);

        return () => {
            if (animationFrameRef.current) {
                cancelAnimationFrame(animationFrameRef.current);
            }
        };
    }, [end, duration, start]);

    return count;
};
