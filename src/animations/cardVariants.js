export const cardVariants = {
    hidden: (i) => ({
        opacity: 0,
        x: i % 2 === 0 ? -150 : 150,
        y: 0,
    }),
    visible: (i) => ({
        opacity: 1,
        x: 0,
        y: 0,
        transition: {
            duration: 0.8,
            delay: i * 0.1,
            ease: "easeOut",
        },
    }),
};
