const cardStyle = {
  maxWidth: 480,
  margin: '0 auto',
  background: '#090d16',
  border: '1px solid #00f3ff',
  borderRadius: 16,
  padding: 12,
  boxShadow: '0 0 20px rgba(0, 243, 255, 0.25)',
  fontFamily: 'monospace',
  color: '#e2e8f0',
};

const headerStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  fontSize: 11,
  color: '#00f3ff',
  marginBottom: 8,
  padding: '0 4px',
};

const imageStyle = {
  width: '100%',
  height: 'auto',
  display: 'block',
  borderRadius: 10,
  border: '1px solid #1e293b',
};

const captionStyle = {
  marginTop: 10,
  fontSize: 12,
  color: '#94a3b8',
  textAlign: 'center',
};

export default function CyberReaperCard() {
  return (
    <figure style={cardStyle}>
      <div style={headerStyle}>
        <span>GNU // UNIT-01</span>
        <span>ASSET: 31748.JPG</span>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="https://images.pexels.com/photos/6125180/pexels-photo-6125180.jpeg?auto=compress&cs=tinysrgb&h=900&w=900"
        alt="Grim Reaper Placeholder - Cybernetic Gnu Character"
        style={imageStyle}
      />
      <figcaption style={captionStyle}>
        GRIM REAPER PLACEHOLDER &bull; NEURAL DAEMON ARCHIVE
      </figcaption>
    </figure>
  );
}
