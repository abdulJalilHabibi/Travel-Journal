export default function Entry(props) {
  return (
    <article className="container">
      <img src={props.img.src} alt={props.img.alt} />
      <div className="main-content">
        <div className="location">
          <img src="../images/location.png" alt="location" />
          <span>{props.country}</span>
          <a href={props.googleMapsLink}>View On Google Mapa</a>
          <h2>{props.title}</h2>
          <p className="p">{props.date}</p>
          <p>{props.text}</p>
        </div>
      </div>
    </article>
  );
}
