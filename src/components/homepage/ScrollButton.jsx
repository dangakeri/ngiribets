function ScrollButton({ src, title, onClick }) {
  return (
    <div
      onClick={onClick}
      className="flex flex-col items-center justify-center gap-2 cursor-pointer group lg:mr-4 mr-2"
    >
      <div className="w-12 h-12 lg:h-16 lg:w-16  flex items-center justify-center bg-secondary rounded-lg transition-colors duration-300 group-hover:bg-primary">
        <img src={src} alt="Live Icon" className="w-8 h-8" />
      </div>
      <span className="text-white text-sm transition-colors duration-300 group-hover:text-primary">
        {title}
      </span>
    </div>
  );
}

export default ScrollButton;
