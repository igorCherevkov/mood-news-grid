import { useState } from "react";
import MoodDial from "./components/MoodDial.jsx";
import NewsGrid from "./components/NewsGrid.jsx";
import NewsModal from "./components/NewsModal.jsx";
import {
  useMoods,
  useNews,
  useRefreshNews,
  queryKeys,
  useNewsRewrite,
} from "./api.js";
import { useQueryClient } from "@tanstack/react-query";

const App = () => {
  const queryClient = useQueryClient();
  const [mood, setMood] = useState("neutral");
  const [active, setActive] = useState(null);

  const {
    data: moods = [],
    isLoading: moodsLoading,
    error: moodsError,
  } = useMoods();

  const {
    data: news = [],
    isLoading: newsLoading,
    error: newsError,
    refetch: refetchNews,
    isRefetching,
  } = useNews(mood);
  const { data: activeDetail, isLoading: detailLoading } = useNewsRewrite(
    active?.id,
    mood,
  );

  const refreshMutation = useRefreshNews();

  const currentMoodObj = moods.find((m) => m.key === mood);

  const getStatusText = () => {
    if (newsLoading || isRefetching) return "Загрузка новостей...";

    if (newsError) return `Ошибка: ${newsError.message}`;

    if (moodsError) return `Ошибка загрузки настроений: ${moodsError.message}`;

    return `Показано ${news.length} новостей`;
  };

  const refreshData = queryClient.getQueryData(queryKeys.newsRefresh);

  const handleRefresh = async () => {
    try {
      await refreshMutation.mutateAsync();

      await refetchNews();
    } catch (error) {
      console.error("Refresh failed:", error);
    }
  };

  return (
    <div
      className="page"
      style={{ "--accent": currentMoodObj?.color || "#6f6b62" }}
    >
      <header className="masthead">
        <div className="masthead-left">
          <h1 className="brand">
            Mood News <em>Grid</em>
          </h1>
        </div>
      </header>

      {!moodsLoading && moods.length > 0 && (
        <div className="dial-wrapper">
          <MoodDial moods={moods} current={mood} onChange={setMood} />
        </div>
      )}

      <div className="statusbar">
        <span className="left">
          {getStatusText()}
          {refreshData && (
            <span className="statusbar-source">
              {" "}
              источник: {refreshData.source}
            </span>
          )}
        </span>
        <button
          className="refresh-btn"
          onClick={handleRefresh}
          disabled={refreshMutation.isPending}
        >
          {refreshMutation.isPending ? "Обновление…" : "Обновить новости"}
        </button>
      </div>

      {newsLoading || isRefetching ? (
        <div className="empty-state">Загрузка новостей...</div>
      ) : newsError ? (
        <div className="empty-state empty-state-error">
          Ошибка загрузки: {newsError.message}
          <br />
          <button className="retry-btn" onClick={() => refetchNews()}>
            Попробовать снова
          </button>
        </div>
      ) : (
        <NewsGrid items={news} onOpen={setActive} />
      )}

      {active && (
        <NewsModal
          item={activeDetail?.item || active}
          rewrite={activeDetail?.rewrite}
          check={activeDetail?.check}
          loading={detailLoading}
          mood={currentMoodObj}
          onClose={() => setActive(null)}
        />
      )}
    </div>
  );
};

export default App;
