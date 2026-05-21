import { HeroGeometric } from "../ui/shape-landing-hero"
import { PulsingBorder } from "@paper-design/shaders-react"
import { motion } from "framer-motion"

export function HeroSection() {
  return (
    <section id="home" className="relative w-full">
      <HeroGeometric 
        badge="✨ Welcome to Panda Praba"
        title1="Premium Branding"
        title2="Creative Studio"
      />

      <div className="absolute bottom-24 right-8 md:right-16 lg:right-24 z-30">
        <div className="relative w-24 h-24 flex items-center justify-center">
          <PulsingBorder
            colors={["#06b6d4", "#0891b2", "#f97316", "#00FF88", "#FFD700", "#FF6B35", "#ffffff"]}
            colorBack="#00000000"
            speed={1.5}
            roundness={1}
            thickness={0.1}
            softness={0.2}
            intensity={5}
            pulse={0.1}
            smoke={0.5}
            smokeSize={4}
            scale={0.65}
            rotation={0}
            frame={9161408}
            style={{ width: "80px", height: "80px", borderRadius: "50%" }}
          />

          <motion.svg
            className="absolute inset-0 w-full h-full"
            viewBox="0 0 100 100"
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
            style={{ transform: "scale(1.6)" }}
          >
            <defs>
              <path id="circle" d="M 50, 50 m -38, 0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0" />
            </defs>
            <text className="text-[11px] fill-black/80 dark:fill-white/80 font-medium tracking-widest transition-colors duration-500">
              <textPath href="#circle" startOffset="0%">
                Panda Praba • Creative Studio • Panda Praba • Creative Studio •
              </textPath>
            </text>
          </motion.svg>
        </div>
      </div>
    </section>
  )
}
