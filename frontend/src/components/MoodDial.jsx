const MoodDial = ({ moods, current, onChange }) => {
  return (
    <div className="dial" role="tablist">
      {moods.map((m) => (
        <button
          key={m.key}
          role="tab"
          aria-selected={m.key === current}
          className={m.key === current ? "active" : ""}
          style={
            m.key === current ? { background: m.color, color: "#fff" } : {}
          }
          onClick={() => onChange(m.key)}
        >
          {m.label}
        </button>
      ))}
    </div>
  );
};

export default MoodDial;
