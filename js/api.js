/* VectorSpace — mock API trên localStorage (thay cho JSON Server) */
(function () {
  const VS = (window.VS = window.VS || {});
  const DB_KEY = "vs_db_v1";
  const SESS_KEY = "vs_session_v1";
  const SESSION_KEY = "vs_session_tab_v1";

  const clone = (o) => JSON.parse(JSON.stringify(o));
  VS.sleep = (ms) => new Promise((r) => setTimeout(r, ms));

  VS.store = {
    db: null,
    init() {
      if (this.db) return this.db;
      try {
        const raw = localStorage.getItem(DB_KEY);
        this.db = raw ? JSON.parse(raw) : clone(window.VS_SEED);
      } catch (e) {
        this.db = clone(window.VS_SEED);
      }
      if (!this.db || typeof this.db !== "object") this.db = clone(window.VS_SEED);
      if (!Array.isArray(this.db.enrollments)) this.db.enrollments = [];
      let migrated = false;
      if (!Array.isArray(this.db.flashcards)) {
        this.db.flashcards = [];
        migrated = true;
      }
      const cardIds = new Set(this.db.flashcards.map((card) => String(card.id)));
      const addedCards = (window.VS_SEED.flashcards || []).filter((card) => !cardIds.has(String(card.id)));
      if (addedCards.length) {
        this.db.flashcards.push(...addedCards.map(clone));
        migrated = true;
      }
      // Bổ sung các câu tự luận mới từ seed cho DB đã tồn tại (không ghi đè câu cũ đã có trong DB).
      if (Array.isArray(this.db.questions) && Array.isArray(window.VS_SEED.questions)) {
        const questionIds = new Set(this.db.questions.map((q) => String(q.id)));
        const addedEssays = window.VS_SEED.questions.filter((q) =>
          q.type === "essay" && !questionIds.has(String(q.id)) && Number(q.id) > 21);
        if (addedEssays.length) {
          this.db.questions.push(...addedEssays.map(clone));
          migrated = true;
        }
        // Bổ sung câu hỏi trắc nghiệm mới (nếu seed có) mà DB chưa có
        const addedMcq = window.VS_SEED.questions.filter((q) =>
          q.type === "mcq" && !questionIds.has(String(q.id)));
        if (addedMcq.length) {
          this.db.questions.push(...addedMcq.map(clone));
          migrated = true;
        }
      }
      // Bổ sung khóa học / chương / bài giảng mới từ seed cho DB đã tồn tại.
      const mergeMissing = (coll) => {
        if (!Array.isArray(this.db[coll]) || !Array.isArray(window.VS_SEED[coll])) return;
        const have = new Set(this.db[coll].map((x) => String(x.id)));
        const missing = window.VS_SEED[coll].filter((x) => !have.has(String(x.id)));
        if (missing.length) {
          this.db[coll].push(...missing.map(clone));
          migrated = true;
        }
      };
      mergeMissing("courses");
      mergeMissing("chapters");
      mergeMissing("lessons");
      // Nâng cấp bài giảng cũ: thêm mô phỏng/ứng dụng/nội dung mới nếu còn thiếu.
      const seedLessons = Array.isArray(window.VS_SEED.lessons) ? window.VS_SEED.lessons : [];
      if (Array.isArray(this.db.lessons)) {
        seedLessons.forEach((seedLesson) => {
          const cur = this.db.lessons.find((l) => l.id === seedLesson.id);
          if (!cur) return;
          if (!cur.sim && seedLesson.sim) { cur.sim = seedLesson.sim; cur.tasks = seedLesson.tasks || seedLesson.sim; cur.hasSim = true; migrated = true; }
          if (!cur.apps && seedLesson.apps) { cur.apps = clone(seedLesson.apps); migrated = true; }
          if ((!cur.skills || !cur.skills.length) && seedLesson.skills && seedLesson.skills.length) { cur.skills = clone(seedLesson.skills); migrated = true; }
          if (cur.content && /Nội dung đang được biên soạn/.test(cur.content) && seedLesson.content) { cur.content = seedLesson.content; migrated = true; }
        });
      }
      const teacher = Array.isArray(this.db.users)
        ? this.db.users.find((user) => user.id === 9 && user.role === "teacher")
        : null;
      if (teacher && teacher.name === "TS. Lê Minh Anh") {
        teacher.name = "ThS. Vũ Ngọc Chinh";
        migrated = true;
      }
      const oldNotification = "TS. Lê Minh Anh đã trả lời câu hỏi “Hạng ma trận và số nghiệm…”.";
      const notification = Array.isArray(this.db.notifications)
        ? this.db.notifications.find((item) => item.id === 3 && item.body === oldNotification)
        : null;
      if (notification) {
        notification.body = "ThS. Vũ Ngọc Chinh đã trả lời câu hỏi “Hạng ma trận và số nghiệm…”.";
        migrated = true;
      }
      (Array.isArray(this.db.activity) ? this.db.activity : []).forEach((item) => {
        if (typeof item.text === "string" && item.text.startsWith("TS. Lê Minh Anh ")) {
          item.text = item.text.replace("TS. Lê Minh Anh ", "ThS. Vũ Ngọc Chinh ");
          migrated = true;
        }
      });
      if (migrated) this.save();
      return this.db;
    },
    save() {
      try { localStorage.setItem(DB_KEY, JSON.stringify(this.db)); } catch (e) { /* quota */ }
    },
    reset() {
      this.db = clone(window.VS_SEED);
      this.save();
    }
  };
  VS.db = () => VS.store.init();
  VS.save = () => VS.store.save();

  /* ---------- Gán lớp: phạm vi bài tập/đề theo lớp học ---------- */
  // courseId = null/undefined → giao cho tất cả các lớp (mô hình cũ).
  // courseId = n → chỉ lớp (khoá học) n có bài đó.
  VS.assignScope = {
    courseIdOf(item, db) {
      if (!item) return null;
      if (item.courseId != null && item.courseId !== "") return Number(item.courseId);
      const store = db || VS.db();
      const lesson = item.lessonId != null ? (store.lessons || []).find((l) => l.id === item.lessonId) : null;
      return lesson && lesson.courseId != null ? Number(lesson.courseId) : null;
    },
    courseById(courseId, db) {
      if (courseId == null) return null;
      return ((db || VS.db()).courses || []).find((c) => c.id === Number(courseId)) || null;
    },
    courseLabel(courseId, db) {
      const course = this.courseById(courseId, db);
      return course ? `${course.code} · ${course.title}` : "Chưa gán lớp";
    },
    // Danh sách courseId mà sinh viên hiện tại đã được duyệt ghi danh.
    studentCourseIds(db, userId) {
      const store = db || VS.db();
      const session = typeof VS.session !== "undefined" && VS.session ? VS.session.get() : null;
      const sid = userId != null ? userId : session && session.id;
      if (sid == null) return new Set();
      return new Set((store.enrollments || [])
        .filter((e) => e.status === "approved" && String(e.studentId) === String(sid))
        .map((e) => Number(e.courseId)));
    },
    // Bài tập/đề có hiển thị cho người dùng này không?
    visibleFor(item, user, db) {
      const need = this.courseIdOf(item, db);
      if (need == null) return true;
      if (!user) return false;
      if (user.role !== "student") return true;
      const done = this.studentCourseIds(db, user.id);
      return done.has(need);
    }
  };

  const mockApiBaseUrl = () => {
    const raw = String((window.VS_SHARED_CONFIG || {}).mockApiBaseUrl || "").trim();
    if (!raw) return "";
    try {
      const url = new URL(raw);
      if (url.protocol !== "https:" || !url.hostname.endsWith(".mockapi.io") ||
        url.pathname !== "/" || url.search || url.hash || url.username || url.password) return "";
      return url.origin;
    } catch (e) {
      return "";
    }
  };
  VS.mockApi = {
    isConfigured: () => !!mockApiBaseUrl(),
    async list(resource) {
      const base = mockApiBaseUrl();
      if (!base) throw new Error("Chưa cấu hình URL MockAPI hợp lệ trong js/shared-config.js.");
      const name = String(resource || "");
      if (!/^[a-zA-Z][a-zA-Z0-9_-]*$/.test(name)) throw new Error("Tên resource MockAPI không hợp lệ.");
      const response = await fetch(`${base}/${encodeURIComponent(name)}`, {
        headers: { Accept: "application/json" }
      });
      const text = await response.text();
      let data = null;
      if (text) {
        try {
          data = JSON.parse(text);
        } catch (e) {
          if (response.ok) throw new Error("MockAPI trả về JSON không hợp lệ.");
        }
      }
      if (!response.ok) {
        const detail = data && (data.message || data.error || data.msg);
        throw new Error(detail || `MockAPI từ chối yêu cầu (${response.status}).`);
      }
      if (!Array.isArray(data)) throw new Error("MockAPI phải trả về một danh sách JSON.");
      return data;
    }
  };

  const BACKUP_FORMAT = "vectorspace-backup";
  const BACKUP_VERSION = 1;
  const BACKUP_COLLECTIONS = ["users", "courses", "chapters", "lessons", "assignments", "exams", "questions", "submissions", "enrollments", "qa", "notifications", "flashcards", "activity"];
  const ID_COLLECTIONS = BACKUP_COLLECTIONS.filter((name) => name !== "activity");
  const isObject = (value) => value !== null && typeof value === "object" && !Array.isArray(value);
  const isId = (value) => Number.isInteger(value) && value > 0;
  const isNumber = (value) => typeof value === "number" && Number.isFinite(value);
  const invalid = (message) => { throw new Error("Dữ liệu không hợp lệ: " + message); };
  const requireString = (record, key, label, allowEmpty = true) => {
    if (typeof record[key] !== "string" || (!allowEmpty && !record[key].trim())) invalid(`${label} thiếu trường ${key}.`);
  };
  const requireIds = (record, key, label) => {
    if (!Array.isArray(record[key]) || record[key].some((id) => !isId(id))) invalid(`${label} có danh sách ${key} không hợp lệ.`);
  };
  const safeHref = (value) => {
    const href = String(value || "").trim();
    if (!href || href.startsWith("#") || href.startsWith("?")) return true;
    try {
      const url = new URL(href, location.href);
      return ["http:", "https:", "file:"].includes(url.protocol);
    } catch (e) {
      return false;
    }
  };
  const sanitizeLessonHtml = (value) => {
    const allowed = new Set(["a", "blockquote", "br", "code", "div", "em", "h2", "h3", "h4", "hr", "i", "li", "ol", "p", "pre", "s", "span", "strong", "sub", "sup", "table", "tbody", "td", "th", "thead", "tr", "u", "ul"]);
    const forbidden = new Set(["script", "style", "iframe", "object", "embed", "svg", "math", "template", "noscript", "form", "input", "button", "textarea", "select"]);
    const doc = new DOMParser().parseFromString(value, "text/html");
    doc.body.querySelectorAll([...forbidden].join(",")).forEach((el) => el.remove());
    doc.body.querySelectorAll("*").forEach((el) => {
      const tag = el.tagName.toLowerCase();
      if (!allowed.has(tag)) {
        el.replaceWith(...el.childNodes);
        return;
      }
      [...el.attributes].forEach((attr) => {
        const name = attr.name.toLowerCase();
        const keep = name === "class" || (["td", "th"].includes(tag) && ["colspan", "rowspan"].includes(name)) || (tag === "a" && name === "href" && safeHref(attr.value));
        if (!keep) el.removeAttribute(attr.name);
      });
      if (tag === "a" && el.hasAttribute("href")) el.setAttribute("rel", "noopener noreferrer");
    });
    return doc.body.innerHTML;
  };
  const validateBackupData = (data) => {
    if (!isObject(data) || !isObject(data.meta)) invalid("thiếu metadata.");
    if (data.enrollments === undefined) data.enrollments = [];
    BACKUP_COLLECTIONS.forEach((name) => {
      if (!Array.isArray(data[name])) invalid(`thiếu danh sách ${name}.`);
      data[name].forEach((record, index) => {
        if (!isObject(record)) invalid(`bản ghi ${name}[${index}] phải là một đối tượng.`);
      });
    });
    ID_COLLECTIONS.forEach((name) => {
      const ids = new Set();
      data[name].forEach((record, index) => {
        if (!isId(record.id)) invalid(`${name}[${index}] có ID không hợp lệ.`);
        if (ids.has(record.id)) invalid(`${name} có ID trùng lặp ${record.id}.`);
        ids.add(record.id);
      });
    });
    if (!data.users.length) invalid("cần ít nhất một người dùng.");
    data.users.forEach((user, i) => {
      const label = `người dùng ${i + 1}`;
      requireString(user, "name", label, false);
      requireString(user, "email", label, false);
      requireString(user, "password", label);
      requireString(user, "role", label, false);
      requireString(user, "status", label, false);
      if (!["student", "teacher", "admin"].includes(user.role)) invalid(`${label} có vai trò không hỗ trợ.`);
      if (!["active", "pending", "locked", "rejected"].includes(user.status)) invalid(`${label} có trạng thái không hỗ trợ.`);
      requireIds(user, "completedLessons", label);
    });
    data.courses.forEach((course, i) => {
      requireString(course, "code", `khóa học ${i + 1}`, false);
      requireString(course, "title", `khóa học ${i + 1}`, false);
      requireString(course, "summary", `khóa học ${i + 1}`);
      requireString(course, "status", `khóa học ${i + 1}`, false);
    });
    const coursesById = new Map(data.courses.map((course) => [course.id, course]));
    const usersById = new Map(data.users.map((user) => [user.id, user]));
    const enrollmentPairs = new Set();
    data.enrollments.forEach((enrollment, i) => {
      const label = `yêu cầu ghi danh ${i + 1}`;
      if (!isId(enrollment.courseId) || !isId(enrollment.studentId)) invalid(`${label} thiếu khóa học hoặc sinh viên.`);
      requireString(enrollment, "status", label, false);
      requireString(enrollment, "requestedAt", label, false);
      if (!["pending", "approved", "rejected"].includes(enrollment.status)) invalid(`${label} có trạng thái không hỗ trợ.`);
      const course = coursesById.get(enrollment.courseId);
      const student = usersById.get(enrollment.studentId);
      if (!course || !student || student.role !== "student") invalid(`${label} tham chiếu khóa học hoặc sinh viên không hợp lệ.`);
      const pair = `${enrollment.courseId}:${enrollment.studentId}`;
      if (enrollmentPairs.has(pair)) invalid(`${label} bị trùng khóa học và sinh viên.`);
      enrollmentPairs.add(pair);
      if (enrollment.status === "pending") {
        if (enrollment.reviewedAt !== undefined || enrollment.reviewedBy !== undefined) invalid(`${label} đang chờ duyệt nhưng đã có thông tin xét duyệt.`);
      } else {
        requireString(enrollment, "reviewedAt", label, false);
        if (!isId(enrollment.reviewedBy)) invalid(`${label} thiếu người xét duyệt.`);
        const reviewer = usersById.get(enrollment.reviewedBy);
        if (!reviewer || !["teacher", "admin"].includes(reviewer.role)) invalid(`${label} có người xét duyệt không hợp lệ.`);
      }
      if (enrollment.rejectionReason !== undefined) requireString(enrollment, "rejectionReason", label);
    });
    data.chapters.forEach((chapter, i) => {
      requireString(chapter, "title", `chương ${i + 1}`, false);
      if (!isId(chapter.courseId) || !isNumber(chapter.order)) invalid(`chương ${i + 1} thiếu khóa học hoặc thứ tự.`);
    });
    data.lessons.forEach((lesson, i) => {
      const label = `bài giảng ${i + 1}`;
      requireString(lesson, "title", label, false);
      requireString(lesson, "summary", label);
      requireString(lesson, "content", label);
      requireString(lesson, "status", label, false);
      if (!isId(lesson.courseId) || (lesson.chapterId !== null && !isId(lesson.chapterId)) || !isNumber(lesson.order)) invalid(`${label} thiếu khóa học, chương hoặc thứ tự.`);
      if (!Array.isArray(lesson.objectives) || lesson.objectives.some((item) => typeof item !== "string")) invalid(`${label} có mục tiêu học tập không hợp lệ.`);
    });
    data.assignments.forEach((item, i) => {
      requireString(item, "title", `bài tập ${i + 1}`, false);
      requireString(item, "type", `bài tập ${i + 1}`, false);
      requireString(item, "status", `bài tập ${i + 1}`, false);
      requireIds(item, "questionIds", `bài tập ${i + 1}`);
    });
    data.exams.forEach((item, i) => {
      requireString(item, "title", `đề thi ${i + 1}`, false);
      requireString(item, "description", `đề thi ${i + 1}`);
      requireString(item, "status", `đề thi ${i + 1}`, false);
      requireIds(item, "questionIds", `đề thi ${i + 1}`);
      if (!isId(item.courseId) || !isNumber(item.minutes) || item.minutes <= 0) invalid(`đề thi ${i + 1} có thời lượng không hợp lệ.`);
    });
    data.questions.forEach((question, i) => {
      const label = `câu hỏi ${i + 1}`;
      requireString(question, "content", label, false);
      requireString(question, "type", label, false);
      requireString(question, "difficulty", label, false);
      if (question.type === "mcq") {
        if (!Array.isArray(question.options) || question.options.length < 2 || question.options.some((option) => typeof option !== "string")) invalid(`${label} có lựa chọn không hợp lệ.`);
        if (!Number.isInteger(question.answer) || question.answer < 0 || question.answer >= question.options.length) invalid(`${label} có đáp án không hợp lệ.`);
      } else if (question.type === "essay") {
        if (!Array.isArray(question.hints) || question.hints.some((hint) => typeof hint !== "string")) invalid(`${label} có gợi ý không hợp lệ.`);
        requireString(question, "solution", label);
      } else {
        invalid(`${label} có loại không hỗ trợ.`);
      }
    });
    data.submissions.forEach((submission, i) => {
      const label = `bài nộp ${i + 1}`;
      requireString(submission, "title", label, false);
      requireString(submission, "kind", label, false);
      requireString(submission, "status", label, false);
      requireString(submission, "submittedAt", label, false);
      if (submission.feedback !== undefined) requireString(submission, "feedback", label);
      if (submission.essayText !== undefined) requireString(submission, "essayText", label);
      if (!isId(submission.studentId) || !isId(submission.refId) || !isNumber(submission.maxScore)) invalid(`${label} thiếu thông tin sinh viên, bài tập hoặc điểm tối đa.`);
      if (submission.score !== null && !isNumber(submission.score)) invalid(`${label} có điểm không hợp lệ.`);
      if (submission.answers !== undefined && !isObject(submission.answers)) invalid(`${label} có câu trả lời không hợp lệ.`);
    });
    data.qa.forEach((question, i) => {
      const label = `câu hỏi Q&A ${i + 1}`;
      requireString(question, "title", label, false);
      requireString(question, "body", label, false);
      if (!isId(question.authorId) || !Array.isArray(question.tags) || question.tags.some((tag) => typeof tag !== "string") || !Array.isArray(question.answers)) invalid(`${label} thiếu thông tin tác giả, thẻ hoặc câu trả lời.`);
      question.answers.forEach((answer, j) => {
        requireString(answer, "body", `câu trả lời ${j + 1} của ${label}`, false);
        if (!isId(answer.id) || !isId(answer.authorId) || !isNumber(answer.votes)) invalid(`câu trả lời ${j + 1} của ${label} không hợp lệ.`);
      });
    });
    data.notifications.forEach((notification, i) => {
      requireString(notification, "title", `thông báo ${i + 1}`, false);
      requireString(notification, "body", `thông báo ${i + 1}`);
      requireString(notification, "href", `thông báo ${i + 1}`);
      if (!safeHref(notification.href)) invalid(`thông báo ${i + 1} có liên kết không an toàn.`);
    });
    data.flashcards.forEach((card, i) => {
      const label = `flashcard ${i + 1}`;
      requireString(card, "topic", label, false);
      requireString(card, "term", label, false);
      requireString(card, "def", label, false);
      if (card.difficulty !== undefined && !["Khá", "Khó", "Rất khó"].includes(card.difficulty)) invalid(`${label} có độ khó không hợp lệ.`);
    });
    data.activity.forEach((item, i) => {
      requireString(item, "time", `hoạt động ${i + 1}`, false);
      requireString(item, "text", `hoạt động ${i + 1}`, false);
    });
    return data;
  };
  const normalizeBackupData = (data) => {
    const next = clone(validateBackupData(data));
    next.lessons.forEach((lesson) => { lesson.content = sanitizeLessonHtml(lesson.content); });
    return next;
  };

  VS.backup = {
    MAX_BYTES: 5 * 1024 * 1024,
    create() {
      const data = clone(VS.db());
      return {
        app: "VectorSpace",
        format: BACKUP_FORMAT,
        version: BACKUP_VERSION,
        exportedAt: new Date().toISOString(),
        counts: Object.fromEntries(BACKUP_COLLECTIONS.map((name) => [name, data[name].length])),
        data
      };
    },
    parse(text) {
      let root;
      try { root = JSON.parse(text); } catch (e) { throw new Error("Tệp không phải JSON hợp lệ."); }
      if (isObject(root) && root.format === BACKUP_FORMAT) {
        if (root.version !== BACKUP_VERSION) throw new Error(`Phiên bản bản sao lưu ${root.version} không được hỗ trợ.`);
        if (!isObject(root.data)) invalid("thiếu dữ liệu bên trong bản sao lưu.");
        return { data: normalizeBackupData(root.data), exportedAt: typeof root.exportedAt === "string" ? root.exportedAt : "" };
      }
      return { data: normalizeBackupData(root), exportedAt: "" };
    },
    import(data) {
      const next = normalizeBackupData(data);
      try {
        localStorage.setItem(DB_KEY, JSON.stringify(next));
      } catch (e) {
        throw new Error("Không thể lưu dữ liệu. Trình duyệt có thể đã hết dung lượng lưu trữ.");
      }
      VS.store.db = next;
      return next;
    }
  };

  VS.uid = (coll) => {
    const arr = VS.db()[coll] || [];
    return arr.reduce((m, x) => Math.max(m, Number(x.id) || 0), 0) + 1;
  };
  VS.now = () => {
    const d = new Date();
    const pad = (n) => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
  };
  VS.today = () => VS.now().slice(0, 10);

  /* ---------- Phiên đăng nhập ---------- */
  VS.session = {
    get() {
      try {
        const persistent = localStorage.getItem(SESS_KEY);
        const session = sessionStorage.getItem(SESSION_KEY);
        const stored = JSON.parse(persistent || session || "null");
        if (!stored) return null;
        const user = VS.db().users.find((item) => item.id === stored.id);
        if (!user || user.status !== "active" || user.role !== stored.role) {
          this.clear();
          return null;
        }
        return Object.assign({}, stored, { name: user.name, email: user.email });
      } catch (e) { return null; }
    },
    set(u, remember) {
      const persist = remember === undefined ? localStorage.getItem(SESS_KEY) !== null : !!remember;
      const s = { id: u.id, name: u.name, email: u.email, role: u.role, loginAt: new Date().toISOString() };
      this.clear();
      (persist ? localStorage : sessionStorage).setItem(persist ? SESS_KEY : SESSION_KEY, JSON.stringify(s));
      return s;
    },
    clear() {
      localStorage.removeItem(SESS_KEY);
      sessionStorage.removeItem(SESSION_KEY);
      localStorage.removeItem("vs_shared_auth_v1");
    },
    async login(email, password, remember = true) {
      await VS.sleep(550);
      const u = VS.db().users.find((x) => x.email.toLowerCase() === String(email).trim().toLowerCase());
      if (!u || u.password !== password) throw new Error("Email hoặc mật khẩu không đúng.");
      if (u.status === "pending") throw new Error("Tài khoản đang chờ quản trị viên duyệt.");
      if (u.status === "rejected") throw new Error("Tài khoản đã bị từ chối. Vui lòng liên hệ quản trị viên.");
      if (u.status === "locked") throw new Error("Tài khoản đã bị khoá. Vui lòng liên hệ quản trị viên.");
      return VS.session.set(u, remember);
    }
  };
  VS.user = () => {
    const s = VS.session.get();
    if (!s) return null;
    const user = VS.db().users.find((x) => x.id === s.id) || null;
    if (!user) return s.authId ? s : null;
    if (!s.authId) return user;
    return Object.assign({}, user, {
      name: s.name,
      email: s.email,
      role: s.role,
      status: s.status,
      authId: s.authId
    });
  };

  /* ---------- Hằng số nhãn ---------- */
  VS.ROLE = { student: "Sinh viên", teacher: "Giảng viên", admin: "Quản trị viên" };
  VS.STATUS = {
    active: ["Hoạt động", "ok"], pending: ["Chờ duyệt", "warn"], locked: ["Đã khoá", "danger"],
    rejected: ["Bị từ chối", "danger"], cancelled: ["Đã huỷ", "muted"], pendingGrade: ["Chờ chấm", "info"],
    archived: ["Lưu trữ", "muted"], draft: ["Bản nháp", "warn"], published: ["Đã xuất bản", "ok"],
    open: ["Đang mở", "ok"], closed: ["Đã đóng", "muted"],
    graded: ["Đã chấm", "ok"], submitted: ["Đã nộp", "info"],
    trac_nghiem: ["Trắc nghiệm", "info"], tu_luan: ["Tự luận", "accent"],
    de: ["Dễ", "ok"], trung_binh: ["Trung bình", "warn"], kho: ["Khó", "danger"]
  };
  VS.label = (key) => (VS.STATUS[key] ? VS.STATUS[key][0] : key);
  VS.badge = (key) => {
    const s = VS.STATUS[key];
    if (!s) return '<span class="badge">' + key + '</span>';
    return '<span class="badge badge-' + s[1] + '">' + s[0] + '</span>';
  };
})();
