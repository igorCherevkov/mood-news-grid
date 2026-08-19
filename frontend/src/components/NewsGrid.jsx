import { formatDate } from "../utils";

const NewsGrid = ({ items, onOpen }) => {
  if (!items.length) {
    return (
      <div className="empty-state">
        Новостей пока нет - нажмите «Обновить из BBC News RSS»
      </div>
    );
  }

  return (
    <main className="grid">
      {items.map((item) => (
        <article key={item.id} className="card" onClick={() => onOpen(item)}>
          <div className="card-meta">
            <span className="source-badge">{item.source || "News"}</span>
            <span className="date">{formatDate(item.published_at)}</span>
          </div>
          <div className="card-title">{item.title}</div>
          <div className="card-mood-line">
            {item.rewrite?.opener && (
              <span className="mood-frame">{item.rewrite.opener}</span>
            )}
            <span className="core">{item.rewrite?.core}</span>
            {item.rewrite?.closer && (
              <span className="mood-frame"> {item.rewrite.closer}</span>
            )}
          </div>
          <div className="card-foot">
            <span className={`badge ${item.check?.ok ? "ok" : "warn"}`}>
              {item.check?.ok ? "Все факты сохранены" : "Проверьте"}
            </span>
            <span className="open-hint">Подробнее</span>
          </div>
        </article>
      ))}
    </main>
  );
};

export default NewsGrid;
