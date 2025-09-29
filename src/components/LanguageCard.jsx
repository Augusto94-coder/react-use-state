function LanguageCard(props/* { title, description } */) {

    const {/* id, */ titolo, descrizione} = props;
  return (
    <div className="card">
      <h2>{titolo}</h2>
      <p>{descrizione}</p>
    </div>
  );
}

export default LanguageCard;

/* export default LanguageCard; */

/* function LanguageCard({ title, description }) {
  return (
    <div className="card">
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  );
}

export default LanguageCard; */