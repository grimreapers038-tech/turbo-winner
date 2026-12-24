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

const deviceStyle = {
  display: 'block',
  marginTop: 8,
  paddingTop: 8,
  borderTop: '1px solid #1e293b',
  fontSize: 10,
  color: '#64748b',
  textAlign: 'center',
  lineHeight: 1.7,
  overflowWrap: 'anywhere',
};

const deviceLineStyle = {
  display: 'block',
  marginTop: 2,
  color: '#00f3ff',
};

export default function CyberReaperCard() {
  return (
    <figure style={cardStyle}>
      <div style={headerStyle}>
        <span>GNU // UNIT-01</span>
        <span>ASSET: KERNEL-SKULL.JPG</span>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/kernel-skull.jpg"
        alt="Grim Reaper kernel skull placeholder"
        style={imageStyle}
      />
      <figcaption style={captionStyle}>
        GRIM REAPER KERNALS &bull; NEURAL DAEMON ARCHIVE
        <span style={deviceStyle}>
          MOTO G STYLUS - 2025 (XT2517V)
          <br />
          6.6.118-android15-8-gc901ea41aa32-ab15981388-4k
          <span style={deviceLineStyle}>GRIM REAPER RUN ON KERNALS ON THIS PHONE</span>
        </span>
      </figcaption>
    </figure>
  );
}
