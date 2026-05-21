"use client";

import { motion, useMotionValue, useSpring, useTransform, useMotionTemplate, MotionValue } from "framer-motion";
import { Circle } from "lucide-react";
import { cn } from "@/lib/utils";
import React from "react";

function ElegantShape({
    className,
    delay = 0,
    width = 400,
    height = 100,
    rotate = 0,
    gradient = "from-black/[0.08] dark:from-white/[0.08]",
    mouseX,
    mouseY,
    parallaxFactor = 1,
}: {
    className?: string;
    delay?: number;
    width?: number;
    height?: number;
    rotate?: number;
    gradient?: string;
    mouseX?: MotionValue<number>;
    mouseY?: MotionValue<number>;
    parallaxFactor?: number;
}) {
    const defaultX = useMotionValue(0);
    const defaultY = useMotionValue(0);
    const smoothX = useSpring(mouseX || defaultX, { damping: 30, stiffness: 70, mass: 0.8 });
    const smoothY = useSpring(mouseY || defaultY, { damping: 30, stiffness: 70, mass: 0.8 });
    const xOffset = useTransform(smoothX, [-1, 1], [-40 * parallaxFactor, 40 * parallaxFactor]);
    const yOffset = useTransform(smoothY, [-1, 1], [-40 * parallaxFactor, 40 * parallaxFactor]);

    return (
        <motion.div
            initial={{
                opacity: 0,
                y: -150,
                rotate: rotate - 15,
            }}
            animate={{
                opacity: 1,
                y: 0,
                rotate: rotate,
            }}
            transition={{
                duration: 2.4,
                delay,
                ease: [0.23, 0.86, 0.39, 0.96],
                opacity: { duration: 1.2 },
            }}
            className={cn("absolute", className)}
        >
            <motion.div style={{ x: xOffset, y: yOffset }}>
                <motion.div
                    animate={{
                        y: [0, 15, 0],
                    }}
                    transition={{
                        duration: 12,
                        repeat: Number.POSITIVE_INFINITY,
                        ease: "easeInOut",
                    }}
                    style={{
                        width,
                        height,
                    }}
                    className="relative"
                >
                    <div
                        className={cn(
                            "absolute inset-0 rounded-full",
                            "bg-gradient-to-r to-transparent",
                            gradient,
                            "backdrop-blur-[2px] border-2 border-black/[0.15] dark:border-white/[0.15]",
                            "shadow-[0_8px_32px_0_rgba(0,0,0,0.1)] dark:shadow-[0_8px_32px_0_rgba(255,255,255,0.1)]",
                            "after:absolute after:inset-0 after:rounded-full",
                            "after:bg-[radial-gradient(circle_at_50%_50%,rgba(0,0,0,0.2),transparent_70%)] dark:after:bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.2),transparent_70%)]"
                        )}
                    />
                </motion.div>
            </motion.div>
        </motion.div>
    );
}

function HeroGeometric({
    badge = "Design Collective",
    title1 = "Elevate Your Digital Vision",
    title2 = "Crafting Exceptional Websites",
}: {
    badge?: string;
    title1?: string;
    title2?: string;
}) {
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);
    const mousePositionX = useMotionValue(50);
    const mousePositionY = useMotionValue(50);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const { clientX, clientY } = e;
        const { innerWidth, innerHeight } = window;
        
        // For parallax (-1 to 1)
        const x = (clientX / innerWidth - 0.5) * 2;
        const y = (clientY / innerHeight - 0.5) * 2;
        mouseX.set(x);
        mouseY.set(y);

        // For radial gradient (0% to 100%)
        mousePositionX.set((clientX / innerWidth) * 100);
        mousePositionY.set((clientY / innerHeight) * 100);
    };

    const smoothMousePositionX = useSpring(mousePositionX, { damping: 20, stiffness: 100, mass: 0.5 });
    const smoothMousePositionY = useSpring(mousePositionY, { damping: 20, stiffness: 100, mass: 0.5 });

    const background = useMotionTemplate`radial-gradient(circle at ${smoothMousePositionX}% ${smoothMousePositionY}%, rgba(99, 102, 241, 0.15) 0%, transparent 50%)`;

    const fadeUpVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: (i: number) => ({
            opacity: 1,
            y: 0,
            transition: {
                duration: 1,
                delay: 0.5 + i * 0.2,
                ease: [0.25, 0.4, 0.25, 1] as [number, number, number, number],
            },
        }),
    };

    return (
        <div 
            className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-background transition-colors duration-500"
            onMouseMove={handleMouseMove}
            onMouseLeave={() => {
                // Reset slightly towards center when mouse leaves
                mouseX.set(0);
                mouseY.set(0);
                mousePositionX.set(50);
                mousePositionY.set(50);
            }}
        >
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/[0.05] via-transparent to-rose-500/[0.05] blur-3xl" />
            <motion.div style={{ background }} className="absolute inset-0 pointer-events-none z-0" />

            <div className="absolute inset-0 overflow-hidden z-10">
                <ElegantShape
                    delay={0.3}
                    width={600}
                    height={140}
                    rotate={12}
                    gradient="from-indigo-500/[0.15]"
                    className="left-[-10%] md:left-[-5%] top-[15%] md:top-[20%]"
                    mouseX={mouseX}
                    mouseY={mouseY}
                    parallaxFactor={1.5}
                />

                <ElegantShape
                    delay={0.5}
                    width={500}
                    height={120}
                    rotate={-15}
                    gradient="from-rose-500/[0.15]"
                    className="right-[-5%] md:right-[0%] top-[70%] md:top-[75%]"
                    mouseX={mouseX}
                    mouseY={mouseY}
                    parallaxFactor={1.2}
                />

                <ElegantShape
                    delay={0.4}
                    width={300}
                    height={80}
                    rotate={-8}
                    gradient="from-violet-500/[0.15]"
                    className="left-[5%] md:left-[10%] bottom-[5%] md:bottom-[10%]"
                    mouseX={mouseX}
                    mouseY={mouseY}
                    parallaxFactor={0.8}
                />

                <ElegantShape
                    delay={0.6}
                    width={200}
                    height={60}
                    rotate={20}
                    gradient="from-amber-500/[0.15]"
                    className="right-[15%] md:right-[20%] top-[10%] md:top-[15%]"
                    mouseX={mouseX}
                    mouseY={mouseY}
                    parallaxFactor={2.0}
                />

                <ElegantShape
                    delay={0.7}
                    width={150}
                    height={40}
                    rotate={-25}
                    gradient="from-cyan-500/[0.15]"
                    className="left-[20%] md:left-[25%] top-[5%] md:top-[10%]"
                    mouseX={mouseX}
                    mouseY={mouseY}
                    parallaxFactor={0.5}
                />
            </div>

            <div className="absolute bottom-24 left-8 md:left-16 lg:left-24 z-20 max-w-4xl pointer-events-none">
                <div className="text-left pointer-events-auto">
                    <motion.div
                        custom={0}
                        variants={fadeUpVariants}
                        initial="hidden"
                        animate="visible"
                        className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/[0.03] dark:bg-white/[0.03] border border-black/[0.08] dark:border-white/[0.08] mb-8 md:mb-12"
                    >
                        <Circle className="h-2 w-2 fill-rose-500/80" />
                        <span className="text-sm text-foreground/60 tracking-wide">
                            {badge}
                        </span>
                    </motion.div>

                    <motion.div
                        custom={1}
                        variants={fadeUpVariants}
                        initial="hidden"
                        animate="visible"
                    >
                        <h1 className="text-4xl sm:text-6xl md:text-8xl font-heading font-extrabold mb-6 md:mb-8 tracking-tighter leading-[1.1]">
                            <span className="bg-clip-text text-transparent bg-gradient-to-b from-foreground to-foreground/80 transition-all duration-500">
                                {title1}
                            </span>
                            <br />
                            <span
                                className={cn(
                                    "bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 via-foreground/90 to-rose-500 dark:from-indigo-300 dark:via-foreground/90 dark:to-rose-300 transition-all duration-500"
                                )}
                            >
                                {title2}
                            </span>
                        </h1>
                    </motion.div>

                    <motion.div
                        custom={2}
                        variants={fadeUpVariants}
                        initial="hidden"
                        animate="visible"
                    >
                        <p className="text-base sm:text-lg md:text-xl text-foreground/40 mb-8 leading-relaxed font-light tracking-wide max-w-xl pr-4 transition-colors duration-500">
                            Crafting exceptional digital experiences through
                            innovative design and cutting-edge technology.
                        </p>
                    </motion.div>
                </div>
            </div>

            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/80 pointer-events-none z-10 transition-colors duration-500" />
        </div>
    );
}

export { HeroGeometric };
