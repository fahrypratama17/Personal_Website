const PulseDot = () => {
  return (
    <span className="relative flex size-2">
      <span className="absolute inline-flex size-full animate-ping rounded-full bg-violet-400 opacity-60" />
      <span className="relative inline-flex size-2 rounded-full bg-violet-400" />
    </span>
  );
};
export default PulseDot;
