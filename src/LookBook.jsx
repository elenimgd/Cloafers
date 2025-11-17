export default function LookBook({ image, title, className = "", buttonText }) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <img
        src={image}
        alt={title}
        className="w-full h-auto object-cover"
      />
      {/* Button overlay */}
      <button
        className="absolute px-8 py-4 border border-white text-white rounded-lg hover:scale-105 active:scale-95 cursor-pointer transition"
        style={{
          bottom: '45%',  
          left: '50%',   
          transform: 'translateX(-50%)'
        }}
        onClick={() => alert(`Clicked on ${title}`)}
      >
        {buttonText}
      </button>
    
    </div>
  );
}
