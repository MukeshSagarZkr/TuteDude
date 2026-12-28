function Card({children, className="", id}) {
  return (
    <div className={`card ${className}`} id={id}>
      {children}
    </div>
  );
}

export default Card;