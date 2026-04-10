export default function Map({ booths, onOpen }) {
  return (
    <div className="map">
      {booths.map((b) => (
        <button key={b.key} className="booth" onClick={() => onOpen(b.key)}>
          <div className="boothTop">
            <div className="emoji">{b.icon}</div>
            <div className="name">{b.name}</div>
          </div>
          <div className="desc">{b.desc}</div>
        </button>
      ))}
    </div>
  );
}
