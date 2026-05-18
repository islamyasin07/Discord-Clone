const ParticlesBackground = () => {
  return (
    <div className="particles-layer" aria-hidden="true">
      {Array.from({ length: 36 }).map((_, index) => (
        <span key={index} className={`particle particle-${index + 1}`} />
      ))}
    </div>
  );
};

export default ParticlesBackground;