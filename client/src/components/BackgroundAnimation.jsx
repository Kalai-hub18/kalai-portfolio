import { motion, useScroll, useTransform } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

const InteractiveNetwork = () => {
    const canvasRef = useRef(null);
    const [, setDimensions] = useState({ width: 0, height: 0 });

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        let animationFrameId;
        let particles = [];
        const mouse = { x: null, y: null, radius: 150 };

        // Check for dark mode
        const isDarkMode = () => document.documentElement.classList.contains('dark');

        // Particle class
        class Particle {
            constructor() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.size = Math.random() * 2 + 1;
                this.speedX = (Math.random() - 0.5) * 0.5;
                this.speedY = (Math.random() - 0.5) * 0.5;
            }

            update() {
                this.x += this.speedX;
                this.y += this.speedY;

                if (this.x > canvas.width) this.x = 0;
                else if (this.x < 0) this.x = canvas.width;
                if (this.y > canvas.height) this.y = 0;
                else if (this.y < 0) this.y = canvas.height;

                // Mouse interaction
                if (mouse.x && mouse.y) {
                    let dx = mouse.x - this.x;
                    let dy = mouse.y - this.y;
                    let distance = Math.sqrt(dx * dx + dy * dy);
                    if (distance < mouse.radius) {
                        const force = (mouse.radius - distance) / mouse.radius;
                        this.x -= dx * force * 0.03;
                        this.y -= dy * force * 0.03;
                    }
                }
            }

            draw() {
                const color = isDarkMode() ? 'rgba(52, 211, 153, 0.3)' : 'rgba(16, 185, 129, 0.4)';
                ctx.fillStyle = color;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        const init = () => {
            particles = [];
            const count = Math.floor((canvas.width * canvas.height) / 15000);
            for (let i = 0; i < count; i++) {
                particles.push(new Particle());
            }
        };

        const handleResize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            setDimensions({ width: canvas.width, height: canvas.height });
            init();
        };

        const handleMouseMove = (e) => {
            mouse.x = e.clientX;
            mouse.y = e.clientY;
        };

        const handleMouseLeave = () => {
            mouse.x = null;
            mouse.y = null;
        };

        window.addEventListener('resize', handleResize);
        window.addEventListener('mousemove', handleMouseMove);
        window.addEventListener('mouseleave', handleMouseLeave);
        handleResize();

        function connect() {
            const maxDistance = 150;
            const dark = isDarkMode();
            for (let i = 0; i < particles.length; i++) {
                for (let j = i; j < particles.length; j++) {
                    let dx = particles[i].x - particles[j].x;
                    let dy = particles[i].y - particles[j].y;
                    let distance = Math.sqrt(dx * dx + dy * dy);

                    if (distance < maxDistance) {
                        const opacity = 1 - distance / maxDistance;
                        const color = dark ? `rgba(52, 211, 153, ${opacity * 0.1})` : `rgba(16, 185, 129, ${opacity * 0.15})`;
                        ctx.strokeStyle = color;
                        ctx.lineWidth = 1;
                        ctx.beginPath();
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.stroke();
                    }
                }
            }
        }

        function animate() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            for (let i = 0; i < particles.length; i++) {
                particles[i].update();
                particles[i].draw();
            }
            connect();
            animationFrameId = requestAnimationFrame(animate);
        }

        animate();

        return () => {
            window.removeEventListener('resize', handleResize);
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('mouseleave', handleMouseLeave);
            cancelAnimationFrame(animationFrameId);
        };
    }, []);

    return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />;
};

const BackgroundAnimation = () => {
    const { scrollY } = useScroll();
    const blobY1 = useTransform(scrollY, [0, 1000], [0, -200]);
    const blobY2 = useTransform(scrollY, [0, 1000], [0, 200]);

    return (
        <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-gray-50 dark:bg-[#11111b] transition-colors duration-500">
            {/* Subtle Grid - Light Mode Only */}
            <div 
                className="absolute inset-0 opacity-[0.06] dark:opacity-0 transition-opacity duration-1000"
                style={{
                    backgroundImage: `radial-gradient(circle, #059669 1px, transparent 1.5px)`,
                    backgroundSize: '50px 50px'
                }}
            />

            {/* Interactive Network Layer */}
            <InteractiveNetwork />

            {/* Soft Moving Blobs - to fill large white space */}
            <div className="absolute inset-0 opacity-[0.5] dark:opacity-20 transition-opacity duration-1000">
                <motion.div
                    style={{ y: blobY1 }}
                    animate={{
                        x: [0, 100, 0],
                        scale: [1, 1.2, 1],
                    }}
                    transition={{
                        duration: 20,
                        repeat: Infinity,
                        ease: "linear"
                    }}
                    className="absolute -top-[10%] -left-[10%] w-[50%] h-[50%] bg-emerald-300/30 dark:bg-emerald-500/10 rounded-full blur-[120px]"
                />
                <motion.div
                    style={{ y: blobY2 }}
                    animate={{
                        x: [0, -150, 0],
                        scale: [1, 1.1, 1],
                    }}
                    transition={{
                        duration: 25,
                        repeat: Infinity,
                        ease: "linear"
                    }}
                    className="absolute top-[30%] -right-[15%] w-[45%] h-[45%] bg-teal-300/20 dark:bg-teal-500/10 rounded-full blur-[100px]"
                />
            </div>
        </div>
    );
};

export default BackgroundAnimation;
