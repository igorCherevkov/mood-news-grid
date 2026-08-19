const MOODS = [
  {
    key: "neutral",
    label: "Нейтрально",
    color: "#6f6b62",
    opener: "",
    closer: "",
    verbs: {},
  },
  {
    key: "joyful",
    label: "Радостно",
    color: "#d99a2b",
    opener: "Хорошая новость, с которой стоит начать день: ",
    closer: " Согласитесь, приятно это слышать.",
    verbs: {
      said: "радостно поделились",
      says: "с воодушевлением сообщают",
      warns: "мягко напоминают",
      warn: "мягко напоминают",
      confirmed: "с удовольствием подтвердили",
      announced: "с гордостью объявили",
      added: "добавили с улыбкой",
    },
  },
  {
    key: "sad",
    label: "Грустно",
    color: "#4c6c8c",
    opener: "Вот новость, от которой немного щемит сердце: ",
    closer: " Тяжело представить, каково это тем, кого это коснулось.",
    verbs: {
      said: "тихо произнесли",
      says: "с горечью говорят",
      warns: "предупреждают с тяжёлым сердцем",
      warn: "предупреждают с тяжёлым сердцем",
      confirmed: "подтвердили удручающую новость",
      announced: "вынуждены были сообщить",
      added: "добавили со вздохом",
    },
  },
  {
    key: "ironic",
    label: "Иронично",
    color: "#8a5fae",
    opener: "Ну надо же, какая неожиданность: ",
    closer: " Воистину, живём в удивительное время.",
    verbs: {
      said: "изрекли (не иначе)",
      says: "уверяют — ну как же",
      warns: "предупреждают, вот это поворот",
      warn: "предупреждают, вот это поворот",
      confirmed: "официально подтвердили очевидное",
      announced: "торжественно объявили",
      added: "не преминули добавить",
    },
  },
  {
    key: "dramatic",
    label: "Драматично",
    color: "#b23a3a",
    opener: "Внимание. То, что вы сейчас прочитаете, изменит взгляд на день: ",
    closer: " Чем это обернётся дальше — покажет только время.",
    verbs: {
      said: "заявили, чеканя каждое слово",
      says: "категорично заявляют",
      warns: "выступили с тревожным предупреждением",
      warn: "выступили с тревожным предупреждением",
      confirmed: "подтвердили: пути назад нет",
      announced: "объявили — и зал замер",
      added: "добавили, понизив голос",
    },
  },
];

const moodByKey = Object.fromEntries(MOODS.map((m) => [m.key, m]));

const extractProtectedTokens = (text) => {
  const tokens = new Set();

  (text.match(/\d[\d,.:%$£]*\d|\b\d+\b/g) || []).forEach((t) => tokens.add(t));

  (text.match(/["“][^"”]+["”]/g) || []).forEach((t) =>
    tokens.add(t.replace(/[""]/g, "").trim()),
  );

  (text.match(/\b([A-Z][a-z]+(?:\s+[A-Z][a-z]+){0,3})\b/g) || []).forEach(
    (t) => {
      if (!/^(The|A|An|In|On|At|Of|For|With|To|By)\b/.test(t)) tokens.add(t);
    },
  );

  return [...tokens].filter((t) => t.length > 1);
};

const verifyFacts = (original, rewrittenCore) => {
  const tokens = extractProtectedTokens(original);

  const missing = tokens.filter((t) => !rewrittenCore.includes(t));

  return { ok: missing.length === 0, tokens, missing };
};

const buildPrompt = (text, mood, tokens) => {
  return [
    `Перепиши следующий новостной текст в стиле "${mood.label}".`,
    `Не сокращай его и не убирай существующие предложения — сохрани всю структуру.`,
    `Не добавляй новых фактов и не убирай ни одного из следующих элементов`,
    `(они должны присутствовать в ответе дословно): ${tokens.join(", ") || "нет специальных элементов"}.`,
    `Верни только переписанный текст, без пояснений.`,
    ``,
    `Текст: ${text}`,
  ].join("\n");
};

const ruleBasedRewrite = (text, moodKey) => {
  const mood = moodByKey[moodKey] || moodByKey.neutral;

  let core = text;

  Object.entries(mood.verbs).forEach(([from, to]) => {
    core = core.replace(new RegExp(`\\b${from}\\b`, "g"), to);
  });

  return { opener: mood.opener, core, closer: mood.closer, engine: "rule" };
};

const aiRewrite = async (text, moodKey) => {
  if (!process.env.ZAI_API_KEY) {
    console.log("[aiRewrite] ZAI_API_KEY не задан — пропускаем AI-режим");

    return null;
  }

  const mood = moodByKey[moodKey] || moodByKey.neutral;
  const tokens = extractProtectedTokens(text);
  const prompt = buildPrompt(text, mood, tokens);

  try {
    const res = await fetch(
      process.env.ZAI_API_URL ||
        "https://api.z.ai/api/paas/v4/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.ZAI_API_KEY}`,
        },
        body: JSON.stringify({
          model: "GLM-4-Plus",
          messages: [{ role: "user", content: prompt }],
        }),
      },
    );

    if (!res.ok) {
      const bodyText = await res
        .text()
        .catch(() => "<не удалось прочитать тело>");

      console.log(
        `[aiRewrite] HTTP ${res.status} ${res.statusText}: ${bodyText}`,
      );

      return null;
    }

    const data = await res.json();

    const core = data?.choices?.[0]?.message?.content?.trim();
    if (!core) {
      console.log(
        "[aiRewrite] Пустой ответ модели, сырой JSON:",
        JSON.stringify(data),
      );

      return null;
    }

    const check = verifyFacts(text, core);
    if (!check.ok) {
      console.log(
        `[aiRewrite] Проверка фактов не прошла, потеряны токены: ${check.missing.join(", ")}`,
      );

      return null;
    }

    console.log("[aiRewrite] OK, используем ответ AI");

    return { opener: mood.opener, core, closer: mood.closer, engine: "ai" };
  } catch (err) {
    console.log(`[aiRewrite] Ошибка запроса: ${err.message}`);

    return null;
  }
};

const airFailRewrite = async (text, moodKey) => {
  if (!process.env.AIRFAIL_API_KEY) return null;

  const mood = moodByKey[moodKey] || moodByKey.neutral;
  const tokens = extractProtectedTokens(text);
  const prompt = buildPrompt(text, mood, tokens);

  try {
    const form = new FormData();
    form.append("content", prompt);
    form.append(
      "info",
      JSON.stringify({ version: "grok-4.6", temperature: 0.3 }),
    );

    const res = await fetch("https://api.air.fail/public/text/grok", {
      method: "POST",
      headers: { Authorization: process.env.AIRFAIL_API_KEY },
      body: form,
    });

    const rawBody = await res.text();

    if (!res.ok) {
      console.log(
        `[airFailRewrite] HTTP ${res.status} ${res.statusText}: ${rawBody}`,
      );

      return null;
    }

    let data;
    try {
      data = JSON.parse(rawBody);
    } catch {
      console.log(`[airFailRewrite] Ответ не JSON: ${rawBody}`);

      return null;
    }

    const rawContent = Array.isArray(data) ? data[0]?.content : data?.content;

    if (!rawContent) {
      console.log("[airFailRewrite] Пустой ответ:", JSON.stringify(data));

      return null;
    }

    const core = rawContent.replace(/<think>[\s\S]*?<\/think>/gi, "").trim();

    if (!core) {
      console.log(
        "[airFailRewrite] После вырезания <think> текста не осталось:",
        rawContent,
      );

      return null;
    }

    const check = verifyFacts(text, core);
    if (!check.ok) {
      console.log(
        `[airFailRewrite] Факты потеряны: ${check.missing.join(", ")}`,
      );

      return null;
    }

    console.log(`[airFailRewrite] OK: "${core}"`);

    return {
      opener: mood.opener,
      core,
      closer: mood.closer,
      engine: "airfail",
    };
  } catch (err) {
    console.log(
      `[airFailRewrite] Ошибка запроса: ${err.message}${err.cause ? ` (cause: ${err.cause.code || err.cause.message})` : ""}`,
    );

    return null;
  }
};

const buildRewrite = async (text, moodKey) => {
  const airfail = await airFailRewrite(text, moodKey);
  if (airfail) return airfail;

  return ruleBasedRewrite(text, moodKey);
};

module.exports = {
  MOODS,
  extractProtectedTokens,
  verifyFacts,
  buildRewrite,
  ruleBasedRewrite,
};
