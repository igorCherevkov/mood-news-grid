const BASE = "/api";

export const getMoods = async () => {
  const res = await fetch(`${BASE}/moods`);

  if (!res.ok) throw new Error(`Failed to fetch moods: ${r.status}`);

  return res.json();
};

export const getNews = async (mood) => {
  const url = mood
    ? `${BASE}/news?mood=${encodeURIComponent(mood)}`
    : `${BASE}/news`;

  const res = await fetch(url);

  if (!res.ok) throw new Error(`Failed to fetch news: ${r.status}`);

  return res.json();
};

export const refreshNews = async () => {
  const res = await fetch(`${BASE}/news/refresh`, { method: "POST" });

  if (!res.ok) throw new Error(`Failed to refresh news: ${r.status}`);

  return res.json();
};

export const getNewsRewrite = async (id, mood) => {
  const res = await fetch(
    `${BASE}/news/${id}/rewrite?mood=${encodeURIComponent(mood)}`,
  );

  if (!res.ok) throw new Error(`Failed to fetch rewrite: ${r.status}`);

  return res.json();
};

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

export const queryKeys = {
  moods: ["moods"],
  news: (mood) => ["news", mood],
  newsRefresh: ["news", "refresh"],
  newsRewrite: (id, mood) => ["news", id, "rewrite", mood],
};

export const useMoods = () => {
  return useQuery({
    queryKey: queryKeys.moods,
    queryFn: getMoods,
  });
};

export const useNews = (mood) => {
  return useQuery({
    queryKey: queryKeys.news(mood),
    queryFn: () => getNews(mood),
    enabled: !!mood,
  });
};

export const useRefreshNews = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: refreshNews,
    onSuccess: (result) => {
      queryClient.invalidateQueries({
        queryKey: ["news"],
        refetchType: "all",
      });
      queryClient.setQueryData(["news", "refresh"], result);
    },
    onError: (error) => {
      console.error("Failed to refresh news:", error);
    },
  });
};

export const useNewsRewrite = (id, mood) => {
  return useQuery({
    queryKey: queryKeys.newsRewrite(id, mood),
    queryFn: () => getNewsRewrite(id, mood),
    enabled: !!id && !!mood,
  });
};
