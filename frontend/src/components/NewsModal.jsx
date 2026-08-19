import { highlight } from "../utils.js";

const NewsModal = ({ item, rewrite, check, loading, mood, onClose }) => {
  const tokens = check?.tokens || [];

  return (
    <div
      className="overlay"
      onClick={(e) => {
        if (e.target.classList.contains("overlay")) onClose();
      }}
    >
      <div className="modal">
        <div className="modal-head">
          <div className="modal-head-content">
            <h2>{item.title}</h2>
            <div className="src">
              {item.source} ·{" "}
              {new Date(item.published_at).toLocaleString("ru-RU", {
                day: "2-digit",
                month: "long",
                year: "numeric",
                hour: "2-digit",
                minute: "2-digit",
              })}
            </div>
          </div>
          <button className="close-btn" onClick={onClose} aria-label="Закрыть">
            ✕
          </button>
        </div>

        {loading ? (
          <div className="col">
            <div className="col-label">Переписываем...</div>
          </div>
        ) : (
          <>
            <div className="cols">
              <div className="col">
                <div className="col-label">Оригинал (источник)</div>
                <div
                  className="original-text"
                  dangerouslySetInnerHTML={{
                    __html: highlight(item.description, tokens),
                  }}
                />
              </div>
              <div
                className="col"
                style={{ "--accent": mood?.color || "#6f6b62" }}
              >
                <div className="col-label">Режим: {mood?.label}</div>
                <div className="rewritten-text">
                  {rewrite?.opener && (
                    <span className="opener">{rewrite.opener}</span>
                  )}
                  <span
                    dangerouslySetInnerHTML={{
                      __html: highlight(rewrite?.core || "", tokens),
                    }}
                  />
                  {rewrite?.closer && (
                    <span className="closer">{rewrite.closer}</span>
                  )}
                </div>
              </div>
            </div>

            <div className="modal-foot">
              <span className={`badge ${check?.ok ? "ok" : "warn"}`}>
                {check?.ok
                  ? "Все факты сохранены"
                  : `${check?.missing?.length || 0} факт(ов) не найдено`}
              </span>
              <a
                className="source-link"
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
              >
                Открыть источник
              </a>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default NewsModal;
