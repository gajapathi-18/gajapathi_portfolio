import { BallCanvas } from "../canvas";
import { SectionWrapper } from "../../hoc";
import { technologies } from "../../constants";
import { motion } from "framer-motion";

const Tech = () => {
  return (
    <>
      <div className="flex flex-row flex-wrap justify-center gap-10">
        {technologies.map((technology, index) => (
          <motion.div
            initial={{ opacity: 0, scale: 0.5, y: 30 }}
            whileInView={{ opacity: 1, scale: 1, y: [0, -8, 0] }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{
              opacity: { duration: 0.45, delay: index * 0.07 },
              scale: { type: "spring", stiffness: 180, damping: 14, delay: index * 0.07 },
              y: { duration: 3.2, repeat: Infinity, ease: "easeInOut", delay: index * 0.12 },
            }}
            whileHover={{ scale: 1.14, y: -14 }}
            className="tech-ball h-28 w-28"
            key={technology.name}
            title={technology.name}
          >
            <BallCanvas icon={technology.icon} />
          </motion.div>
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(Tech, "tech");
