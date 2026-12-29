(function () {
  const VS = (window.VS = window.VS || {});
  const MIN_LENGTH = 40;
  const MAX_LENGTH = 5000;
  const STORAGE_PREFIX = "vs_ai_review_v1_";
  const STOP_WORDS = new Set([
    "cac", "cho", "cua", "la", "va", "voi", "khi", "neu", "thi", "tu",
    "mot", "hai", "trong", "bang", "de", "hay", "duoc", "co", "khong",
    "em", "ta", "tung", "phan", "sau", "can", "ve"
  ]);
  const REVIEW_STATUSES = new Set(["pending", "accepted", "editing", "rejected"]);

  const normalize = (value) => String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/đ/g, "d");
  const words = (value) => {
    const matches = normalize(value).match(/[a-z0-9]+/g) || [];
    return matches.filter((word) => word.length > 2 && !STOP_WORDS.has(word));
  };
  const isFeedback = (feedback) => feedback && feedback.demo === true &&
    typeof feedback.summary === "string" &&
    typeof feedback.explanation === "string" &&
    ["strengths", "missingPoints", "nextSteps"].every((key) =>
      Array.isArray(feedback[key]) && feedback[key].every((item) => typeof item === "string"));
  const storageKey = (userId, questionId) =>
    STORAGE_PREFIX + (userId == null ? "guest" : userId) + "_" + questionId;

  const validate = (question, answer) => {
    if (!question || !Number.isInteger(question.id)) return "Không tìm thấy câu hỏi để phân tích.";
    const text = String(answer || "").trim();
    if (text.length < MIN_LENGTH) return `Bài làm cần ít nhất ${MIN_LENGTH} ký tự để nhận góp ý.`;
    if (text.length > MAX_LENGTH) return `Bài làm vượt quá giới hạn ${MAX_LENGTH} ký tự.`;
    return "";
  };

  const analyze = async (question, answer) => {
    const error = validate(question, answer);
    if (error) throw new Error(error);

    await VS.sleep(650);

    const answerWords = new Set(words(answer));
    const hints = Array.isArray(question.hints) ? question.hints : [];
    const checks = hints.map((hint, index) => {
      const terms = [...new Set(words(hint))];
      const matched = terms.filter((term) => answerWords.has(term));
      const threshold = Math.max(1, Math.ceil(terms.length * 0.35));
      return { index: index + 1, hint, covered: terms.length > 0 && matched.length >= threshold };
    });
    const covered = checks.filter((check) => check.covered);
    const missing = checks.filter((check) => !check.covered);

    return {
      demo: true,
      summary: checks.length
        ? `Bản demo tìm thấy từ khóa liên quan đến ${covered.length}/${checks.length} gợi ý. Hãy tự kiểm tra lại lập luận và phép tính.`
        : "Câu hỏi chưa có gợi ý để đối chiếu; hãy tự kiểm tra lời giải theo yêu cầu của đề.",
      strengths: covered.map((check) => `Bài làm có từ khóa liên quan đến gợi ý ${check.index}.`),
      missingPoints: missing.map((check) => `Chưa tìm thấy đủ từ khóa liên quan đến gợi ý ${check.index}.`),
      nextSteps: missing.slice(0, 2).map((check) => check.hint),
      explanation: "Đây là góp ý mô phỏng bằng cách so khớp từ khóa với các gợi ý, không phải AI hiểu ngữ nghĩa và không phải điểm chính thức."
    };
  };

  const load = (questionId, userId) => {
    let raw;
    try {
      raw = localStorage.getItem(storageKey(userId, questionId));
    } catch (error) {
      throw new Error("Không thể đọc góp ý đã lưu trên thiết bị.");
    }
    if (!raw) return null;

    let record;
    try {
      record = JSON.parse(raw);
    } catch (error) {
      throw new Error("Dữ liệu góp ý đã lưu bị hỏng. Hãy yêu cầu góp ý mới.");
    }
    if (!record || record.questionId !== questionId || !REVIEW_STATUSES.has(record.status) ||
        typeof record.answerSnapshot !== "string" || !isFeedback(record.feedback)) {
      throw new Error("Dữ liệu góp ý đã lưu không hợp lệ. Hãy yêu cầu góp ý mới.");
    }
    return record;
  };

  const save = (record, userId) => {
    if (!record || !Number.isInteger(record.questionId) || !REVIEW_STATUSES.has(record.status) ||
        typeof record.answerSnapshot !== "string" || !isFeedback(record.feedback)) {
      throw new Error("Không thể lưu góp ý có dữ liệu không hợp lệ.");
    }
    try {
      localStorage.setItem(storageKey(userId, record.questionId), JSON.stringify(record));
    } catch (error) {
      throw new Error("Không thể lưu góp ý. Bộ nhớ trình duyệt có thể đã đầy.");
    }
  };

  VS.aiFeedback = { MIN_LENGTH, MAX_LENGTH, validate, analyze, load, save };
})();
