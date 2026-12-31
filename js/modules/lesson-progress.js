(function () {
  const VS = (window.VS = window.VS || {});
  const STORAGE_PREFIX = "vectorspace_progress:";
  const LEGACY_PREFIX = "vs_lesson_read_";
  const LEGACY_OWNER_PREFIX = "vectorspace_progress_legacy_owner:";
  let guestId = "";

  const createVisitId = () => {
    const cryptoApi = window.crypto || (typeof crypto !== "undefined" ? crypto : null);
    if (cryptoApi && typeof cryptoApi.randomUUID === "function") return cryptoApi.randomUUID();
    return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (character) => {
      const random = Math.floor(Math.random() * 16);
      return (character === "x" ? random : (random & 3) | 8).toString(16);
    });
  };
  const nowIso = () => new Date().toISOString();
  const clampPercent = (value) => Math.round(Math.max(0, Math.min(100, Number(value) || 0)));
  const storageKey = (studentId, lessonId) =>
    STORAGE_PREFIX + encodeURIComponent(String(studentId)) + ":" + encodeURIComponent(String(lessonId));
  const legacyKey = (lessonId) => LEGACY_PREFIX + String(lessonId);
  const legacyOwnerKey = (lessonId) => LEGACY_OWNER_PREFIX + String(lessonId);

  const getLocalItem = (key) => {
    try {
      return localStorage.getItem(key);
    } catch (error) {
      throw new Error("Trình duyệt không cho phép đọc tiến độ bài học.");
    }
  };
  const setLocalItem = (key, value) => {
    try {
      localStorage.setItem(key, value);
    } catch (error) {
      throw new Error("Không thể lưu tiến độ bài học trong trình duyệt.");
    }
  };
  const removeLocalItem = (key) => {
    try {
      localStorage.removeItem(key);
    } catch (error) {
      throw new Error("Không thể hoàn tất chuyển đổi tiến độ bài học cũ.");
    }
  };
  const parseRecord = (raw, studentId, lessonId) => {
    let record;
    try {
      record = JSON.parse(raw);
    } catch (error) {
      throw new Error("Dữ liệu tiến độ bài học bị lỗi định dạng.");
    }
    if (!record || typeof record !== "object" ||
      String(record.studentId) !== String(studentId) ||
      String(record.lessonId) !== String(lessonId) ||
      !Number.isInteger(record.firstReadPercent) ||
      record.firstReadPercent < 0 || record.firstReadPercent > 100 ||
      typeof record.firstVisitId !== "string" || !record.firstVisitId ||
      typeof record.isLocked !== "boolean" ||
      typeof record.firstReadAt !== "string" ||
      (record.lockedAt !== null && typeof record.lockedAt !== "string") ||
      typeof record.updatedAt !== "string") {
      throw new Error("Bản ghi tiến độ bài học không hợp lệ.");
    }
    return record;
  };
  const makeRecord = (studentId, lessonId, visitId, percent, isLocked, timestamp) => ({
    studentId: String(studentId),
    lessonId,
    firstReadPercent: clampPercent(percent),
    firstVisitId: visitId,
    isLocked,
    firstReadAt: timestamp,
    lockedAt: isLocked ? timestamp : null,
    updatedAt: timestamp
  });
  const readLegacyPercent = (lessonId) => {
    const raw = getLocalItem(legacyKey(lessonId));
    if (raw === null || raw.trim() === "") return null;
    const value = Number(raw);
    return Number.isFinite(value) ? clampPercent(value) : null;
  };
  const claimLegacyProgress = (studentId, lessonId) => {
    const key = legacyOwnerKey(lessonId);
    const owner = getLocalItem(key);
    if (owner && owner !== String(studentId)) return false;
    if (!owner) {
      setLocalItem(key, String(studentId));
      if (getLocalItem(key) !== String(studentId)) return false;
    }
    return true;
  };
  const readLocalRecord = (studentId, lessonId) => {
    const raw = getLocalItem(storageKey(studentId, lessonId));
    return raw === null ? null : parseRecord(raw, studentId, lessonId);
  };
  const writeLocalRecord = (record) => {
    setLocalItem(storageKey(record.studentId, record.lessonId), JSON.stringify(record));
    return record;
  };
  const importLegacyLocal = (studentId, lessonId) => {
    const percent = readLegacyPercent(lessonId);
    if (percent === null || !claimLegacyProgress(studentId, lessonId)) return null;
    const timestamp = nowIso();
    const record = makeRecord(studentId, lessonId, createVisitId(), percent, true, timestamp);
    writeLocalRecord(record);
    removeLocalItem(legacyKey(lessonId));
    return record;
  };
  const loadLocalRecord = (studentId, lessonId, migrateLegacy) => {
    const record = readLocalRecord(studentId, lessonId);
    if (record || !migrateLegacy) return record;
    return importLegacyLocal(studentId, lessonId);
  };
  const snapshot = (record) => JSON.parse(JSON.stringify(record));
  const isRemoteIdentity = (identity) => {
    const session = VS.session && VS.session.get();
    return !!(identity.isStudent && session && session.authId &&
      VS.sharedAuth && VS.sharedAuth.isConfigured() && VS.sharedAuth.hasSession());
  };
  const importLegacyRemote = async (identity, lessonId, visitId) => {
    const percent = readLegacyPercent(lessonId);
    if (percent === null || !claimLegacyProgress(identity.studentId, lessonId)) return null;
    const record = await VS.sharedAuth.startLessonRead(lessonId, visitId, percent);
    if (record.firstVisitId === visitId && record.isLocked &&
      record.firstReadPercent >= percent) {
      removeLocalItem(legacyKey(lessonId));
    }
    return record;
  };

  const resolveIdentity = (user = VS.user()) => {
    const session = VS.session && VS.session.get();
    if (user && user.role === "student") {
      const id = user.authId || (session && session.authId) || user.id;
      if (id !== null && id !== undefined && String(id)) {
        return { studentId: String(id), isStudent: true };
      }
    }
    if (!guestId) {
      try {
        guestId = sessionStorage.getItem("vs_lesson_progress_guest_id") || "";
        if (!guestId) {
          guestId = createVisitId();
          sessionStorage.setItem("vs_lesson_progress_guest_id", guestId);
        }
      } catch (error) {
        guestId = createVisitId();
      }
    }
    return { studentId: "guest:" + guestId, isStudent: false };
  };

  const list = async (identity, lessonIds) => {
    const records = new Map();
    if (isRemoteIdentity(identity)) {
      const sharedRecords = await VS.sharedAuth.getLessonReadProgress(null);
      sharedRecords.forEach((record) => records.set(String(record.lessonId), record));
      for (const lessonId of lessonIds) {
        const key = String(lessonId);
        if (records.has(key)) continue;
        const visitId = createVisitId();
        const migrated = await importLegacyRemote(identity, lessonId, visitId);
        if (migrated) records.set(key, migrated);
      }
      return records;
    }
    for (const lessonId of lessonIds) {
      const record = loadLocalRecord(identity.studentId, lessonId, identity.isStudent);
      if (record) records.set(String(lessonId), snapshot(record));
    }
    return records;
  };

  const begin = async (identity, lessonId) => {
    const visitId = createVisitId();
    if (isRemoteIdentity(identity)) {
      const existing = await VS.sharedAuth.getLessonReadProgress(String(lessonId));
      let record;
      if (existing.length) {
        record = await VS.sharedAuth.startLessonRead(lessonId, visitId);
      } else {
        record = await importLegacyRemote(identity, lessonId, visitId);
        if (!record) record = await VS.sharedAuth.startLessonRead(lessonId, visitId);
      }
      return createRemoteSession(lessonId, visitId, record);
    }

    let record = loadLocalRecord(identity.studentId, lessonId, identity.isStudent);
    if (!record) {
      record = makeRecord(identity.studentId, lessonId, visitId, 0, false, nowIso());
      writeLocalRecord(record);
    } else if (!record.isLocked && record.firstVisitId !== visitId) {
      record.isLocked = true;
      record.lockedAt = nowIso();
      record.updatedAt = record.lockedAt;
      writeLocalRecord(record);
    }
    return createLocalSession(identity.studentId, lessonId, visitId, record);
  };

  const createLocalSession = (studentId, lessonId, visitId, initialRecord) => {
    const key = storageKey(studentId, lessonId);
    let record = initialRecord;
    const lockLiveRecord = (live) => {
      if (!live.isLocked) {
        live.isLocked = true;
        live.lockedAt = nowIso();
        live.updatedAt = live.lockedAt;
        writeLocalRecord(live);
      }
      record = live;
      return snapshot(record);
    };
    return {
      key,
      visitId,
      isRemote: false,
      snapshot: () => snapshot(record),
      refresh: () => {
        const live = readLocalRecord(studentId, lessonId);
        if (live) record = live;
        return snapshot(record);
      },
      update: async (percent) => {
        if (record.isLocked) return snapshot(record);
        const live = readLocalRecord(studentId, lessonId);
        if (!live) throw new Error("Không tìm thấy phiên đọc đầu tiên của bài học.");
        if (live.isLocked || live.firstVisitId !== visitId) return lockLiveRecord(live);
        const nextPercent = clampPercent(percent);
        if (nextPercent > live.firstReadPercent) {
          live.firstReadPercent = nextPercent;
          live.updatedAt = nowIso();
          writeLocalRecord(live);
        }
        record = live;
        return snapshot(record);
      },
      finish: async (percent) => {
        if (record.isLocked) return snapshot(record);
        const live = readLocalRecord(studentId, lessonId);
        if (!live) throw new Error("Không tìm thấy phiên đọc đầu tiên của bài học.");
        if (live.isLocked || live.firstVisitId !== visitId) return lockLiveRecord(live);
        const nextPercent = clampPercent(percent);
        if (nextPercent > live.firstReadPercent) live.firstReadPercent = nextPercent;
        live.isLocked = true;
        live.lockedAt = nowIso();
        live.updatedAt = live.lockedAt;
        writeLocalRecord(live);
        record = live;
        return snapshot(record);
      }
    };
  };

  const createRemoteSession = (lessonId, visitId, initialRecord) => {
    let record = initialRecord;
    return {
      key: "",
      visitId,
      isRemote: true,
      snapshot: () => snapshot(record),
      refresh: async () => {
        const records = await VS.sharedAuth.getLessonReadProgress(String(lessonId));
        if (records.length) record = records[0];
        return snapshot(record);
      },
      update: async (percent, options = {}) => {
        if (record.isLocked) return snapshot(record);
        record = await VS.sharedAuth.updateLessonReadProgress(
          lessonId, visitId, clampPercent(percent), false, options.keepalive === true
        );
        return snapshot(record);
      },
      finish: async (percent, options = {}) => {
        if (record.isLocked) return snapshot(record);
        record = await VS.sharedAuth.updateLessonReadProgress(
          lessonId, visitId, clampPercent(percent), true, options.keepalive === true
        );
        return snapshot(record);
      }
    };
  };

  VS.lessonProgress = {
    resolveIdentity,
    createVisitId,
    list,
    begin
  };
})();
