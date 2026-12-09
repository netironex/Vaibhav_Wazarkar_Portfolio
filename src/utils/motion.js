// Framer Motion animation variants
export const fadeIn = (direction = 'up', delay = 0) => {
  const directionConfig = {
    up: { y: 100 },
    down: { y: -100 },
    left: { x: 100 },
    right: { x: -100 },
  };

  return {
    hidden: {
      opacity: 0,
      ...directionConfig[direction],
    },
    show: {
      opacity: 1,
      y: 0,
      x: 0,
      transition: {
        type: 'spring',
        duration: 0.8,
        delay,
      },
    },
  };
};

export const slideIn = (direction = 'left', delay = 0, duration = 0.8) => {
  const directionConfig = {
    left: { x: -200 },
    right: { x: 200 },
    up: { y: 200 },
    down: { y: -200 },
  };

  return {
    hidden: directionConfig[direction],
    show: {
      x: 0,
      y: 0,
      transition: {
        type: 'spring',
        duration,
        delay,
      },
    },
  };
};

export const staggerContainer = (staggerChildren = 0.1, delayChildren = 0) => {
  return {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren,
        delayChildren,
      },
    },
  };
};

export const textVariant = (delay = 0) => {
  return {
    hidden: {
      y: 50,
      opacity: 0,
    },
    show: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring',
        duration: 1.25,
        delay,
      },
    },
  };
};

export const scaleIn = (delay = 0) => {
  return {
    hidden: {
      scale: 0,
      opacity: 0,
    },
    show: {
      scale: 1,
      opacity: 1,
      transition: {
        type: 'spring',
        duration: 0.8,
        delay,
      },
    },
  };
};

export const hoverScale = (scale = 1.05) => {
  return {
    whileHover: {
      scale,
      transition: { duration: 0.3 },
    },
  };
};

export const tapScale = (scale = 0.95) => {
  return {
    whileTap: { scale },
  };
};
