(function () {
  const VS = (window.VS = window.VS || {});
  const AUTH_KEY = "vs_shared_auth_v1";
  const SESSION_KEY = "vs_session_v1";
  const config = window.VS_SHARED_CONFIG || {};
  const baseUrl = String(config.supabaseUrl || "").replace(/\/+$/, "");
  const anonKey = String(config.supabaseAnonKey || "");
  let refreshInFlight = null;

  const isConfigured = () => /^https:\/\/[^/]+$/.test(baseUrl) && anonKey.length > 0;
  const readStoredAuth = () => {
    try { return JSON.parse(localStorage.getItem(AUTH_KEY) || "null"); } catch (error) { return null; }
  };
  const parseResponse = async (response) => {
    const text = await response.text();
    let data = null;
    if (text) {
      try { data = JSON.parse(text); } catch (error) { throw new Error("Backend trả về dữ liệu không hợp lệ."); }
    }
    if (!response.ok) {
      throw new Error(data && (data.msg || data.message || data.error_description || data.error) || `Backend từ chối yêu cầu (${response.status}).`);
    }
    return data;
  };
  const authRequest = async (path, body, token) => {
    const headers = { apikey: anonKey, "Content-Type": "application/json" };
    if (token) headers.Authorization = "Bearer " + token;
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 12000);
    try {
      const response = await fetch(baseUrl + "/auth/v1/" + path, {
        method: "POST",
        headers,
        body: JSON.stringify(body),
        signal: controller.signal
      });
      return await parseResponse(response);
    } catch (error) {
      if (error && error.name === "AbortError") {
        throw new Error("Supabase không phản hồi sau 12 giây. Kiểm tra kết nối mạng và trạng thái project Supabase rồi thử lại.");
      }
      if (error instanceof TypeError) {
        throw new Error("Không kết nối được tới Supabase. Kiểm tra mạng, URL backend và trạng thái project Supabase.");
      }
      throw error;
    } finally {
      clearTimeout(timeoutId);
    }
  };
  const saveAuth = (data) => {
    const value = {
      accessToken: data.access_token,
      refreshToken: data.refresh_token,
      expiresAt: Date.now() + (Number(data.expires_in) || 3600) * 1000,
      userId: data.user && data.user.id
    };
    localStorage.setItem(AUTH_KEY, JSON.stringify(value));
    return value;
  };
  const clearSharedSession = () => {
    if (VS.session && typeof VS.session.clear === "function") VS.session.clear();
    else {
      localStorage.removeItem(AUTH_KEY);
      localStorage.removeItem(SESSION_KEY);
      sessionStorage.removeItem(SESSION_KEY);
    }
  };
  const getAccessToken = async () => {
    if (!isConfigured()) throw new Error("Chưa cấu hình backend dùng chung.");
    const current = readStoredAuth();
    if (!current || !current.accessToken || !current.refreshToken) {
      clearSharedSession();
      throw new Error("Phiên đăng nhập không còn hợp lệ. Hãy đăng nhập lại.");
    }
    if (current.expiresAt > Date.now() + 30000) return current.accessToken;
    if (!refreshInFlight) {
      const refresh = async () => {
        const latest = readStoredAuth();
        if (!latest || !latest.accessToken || !latest.refreshToken) {
          clearSharedSession();
          throw new Error("Phiên đăng nhập không còn hợp lệ. Hãy đăng nhập lại.");
        }
        if (latest.expiresAt > Date.now() + 30000) return latest.accessToken;
        try {
          const refreshed = await authRequest("token?grant_type=refresh_token", { refresh_token: latest.refreshToken });
          return saveAuth(refreshed).accessToken;
        } catch (error) {
          if (/invalid refresh token|refresh token.*(not found|invalid)/i.test(error.message || "")) {
            clearSharedSession();
            throw new Error("Phiên đăng nhập Supabase đã hết hạn. Hãy đăng nhập lại để tiếp tục.");
          }
          throw error;
        }
      };
      const locks = window.navigator && window.navigator.locks;
      const request = locks && typeof locks.request === "function"
        ? locks.request("vectorspace-supabase-token-refresh", refresh)
        : refresh();
      refreshInFlight = request.finally(() => { refreshInFlight = null; });
    }
    return refreshInFlight;
  };
  const apiRequest = async (path, options = {}) => {
    if (!isConfigured()) throw new Error("Chưa cấu hình backend dùng chung.");
    const token = options.public ? anonKey : await getAccessToken();
    const headers = {
      apikey: anonKey,
      Authorization: "Bearer " + token,
      Accept: "application/json"
    };
    if (options.body !== undefined) headers["Content-Type"] = "application/json";
    if (options.returnRepresentation) headers.Prefer = "return=representation";
    const response = await fetch(baseUrl + "/rest/v1/" + path, {
      method: options.method || "GET",
      headers,
      body: options.body === undefined ? undefined : JSON.stringify(options.body),
      keepalive: options.keepalive === true
    });
    return parseResponse(response);
  };
  const getProfile = async (userId, token) => {
    const headers = { apikey: anonKey, Authorization: "Bearer " + token };
    const query = "profiles?select=id,email,full_name,role,status&id=eq." + encodeURIComponent(userId);
    const result = await parseResponse(await fetch(baseUrl + "/rest/v1/" + query, { headers }));
    if (!Array.isArray(result) || !result.length) {
      throw new Error("Không tìm thấy hồ sơ dùng chung. Hãy chạy migration Supabase và kiểm tra trigger hồ sơ.");
    }
    return result[0];
  };
  const saveUserSession = (profile) => {
    const db = VS.db();
    let localUser = db.users.find(user => user.email.toLowerCase() === profile.email.toLowerCase());
    let changed = false;
    if (!localUser) {
      localUser = {
        id: VS.uid("users"),
        name: profile.full_name,
        email: profile.email,
        password: "",
        role: profile.role,
        status: profile.status,
        joinedAt: VS.today(),
        bio: "",
        completedLessons: []
      };
      db.users.push(localUser);
      changed = true;
    } else {
      const sharedFields = {
        name: profile.full_name,
        email: profile.email,
        role: profile.role,
        status: profile.status,
        password: ""
      };
      Object.entries(sharedFields).forEach(([key, value]) => {
        if (localUser[key] !== value) {
          localUser[key] = value;
          changed = true;
        }
      });
    }
    if (changed) VS.save();
    const session = {
      id: localUser.id,
      authId: profile.id,
      provider: "supabase",
      name: profile.full_name,
      email: profile.email,
      role: profile.role,
      status: profile.status,
      loginAt: new Date().toISOString()
    };
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    return session;
  };
  const signIn = async (email, password) => {
    if (!isConfigured()) throw new Error("Chưa cấu hình backend dùng chung.");
    const data = await authRequest("token?grant_type=password", {
      email: String(email).trim().toLowerCase(),
      password
    });
    const auth = saveAuth(data);
    try {
      const profile = await getProfile(auth.userId, auth.accessToken);
      if (profile.status === "pending") throw new Error("Tài khoản đang chờ quản trị viên kích hoạt.");
      if (profile.status !== "active") throw new Error("Tài khoản đã bị khoá hoặc không hoạt động.");
      return saveUserSession(profile);
    } catch (error) {
      localStorage.removeItem(AUTH_KEY);
      localStorage.removeItem(SESSION_KEY);
      throw error;
    }
  };
  const signUp = async (name, email, password, role) => {
    if (!isConfigured()) throw new Error("Chưa cấu hình backend dùng chung.");
    if (!["student", "teacher"].includes(role)) throw new Error("Vai trò đăng ký không hợp lệ.");
    const result = await authRequest("signup", {
      email: String(email).trim().toLowerCase(),
      password,
      data: {
        full_name: String(name).trim(),
        requested_role: role
      }
    });
    // GoTrue returns a User object directly when email confirmation is enabled,
    // but nests the user in an access-token response when confirmation is off.
    const user = result && (result.user || (result.id && result.email ? result : null));
    if (!user) throw new Error("Supabase không trả về thông tin tài khoản sau khi đăng ký.");
    const accessToken = result.access_token || (result.session && result.session.access_token);
    return { confirmationRequired: !accessToken, email: user.email || email, requestedRole: role };
  };
  const resendSignupConfirmation = (email) => {
    if (!isConfigured()) throw new Error("Chưa cấu hình backend dùng chung.");
    return authRequest("resend", {
      type: "signup",
      email: String(email).trim().toLowerCase()
    });
  };
  const getPendingStudentAccounts = () => apiRequest("rpc/get_pending_student_accounts", {
    method: "POST",
    body: {}
  });
  const reviewStudentAccount = (profileId, decision) => apiRequest("rpc/review_shared_student_account", {
    method: "POST",
    body: { p_profile_id: profileId, p_decision: decision }
  });
  const mapLessonReadProgress = (record) => {
    if (!record || typeof record !== "object") throw new Error("Backend trả về tiến độ bài học không hợp lệ.");
    return {
      studentId: record.student_id,
      lessonId: String(record.lesson_id),
      firstReadPercent: Number(record.first_read_percent),
      firstVisitId: record.first_visit_id,
      isLocked: record.is_locked,
      firstReadAt: record.first_read_at,
      lockedAt: record.locked_at,
      updatedAt: record.updated_at
    };
  };
  const getLessonReadProgress = async (lessonId) => {
    const records = await apiRequest("rpc/get_my_lesson_read_progress", {
      method: "POST",
      body: { p_lesson_id: lessonId === null || lessonId === undefined ? null : String(lessonId) }
    });
    if (!Array.isArray(records)) throw new Error("Backend không trả về danh sách tiến độ bài học.");
    return records.map(mapLessonReadProgress);
  };
  const startLessonRead = async (lessonId, visitId, legacyPercent) => {
    const record = await apiRequest("rpc/start_lesson_read", {
      method: "POST",
      body: {
        p_lesson_id: String(lessonId),
        p_visit_id: visitId,
        p_legacy_percent: legacyPercent === undefined ? null : legacyPercent
      }
    });
    return mapLessonReadProgress(record);
  };
  const updateLessonReadProgress = async (lessonId, visitId, percent, lock, keepalive) => {
    const record = await apiRequest("rpc/update_my_lesson_read_progress", {
      method: "POST",
      body: {
        p_lesson_id: String(lessonId),
        p_visit_id: visitId,
        p_percent: percent,
        p_lock: lock === true
      },
      keepalive: keepalive === true
    });
    return mapLessonReadProgress(record);
  };
  const sendPasswordReset = (email, redirectTo) => {
    if (!isConfigured()) throw new Error("Chưa cấu hình backend dùng chung.");
    return authRequest("recover?redirect_to=" + encodeURIComponent(redirectTo), {
      email: String(email).trim().toLowerCase()
    });
  };
  const updatePassword = async (accessToken, password) => {
    if (!isConfigured()) throw new Error("Chưa cấu hình backend dùng chung.");
    const response = await fetch(baseUrl + "/auth/v1/user", {
      method: "PUT",
      headers: {
        apikey: anonKey,
        Authorization: "Bearer " + accessToken,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ password })
    });
    const result = await parseResponse(response);
    localStorage.removeItem(AUTH_KEY);
    localStorage.removeItem(SESSION_KEY);
    return result;
  };
  const signOut = async () => {
    const current = readStoredAuth();
    localStorage.removeItem(AUTH_KEY);
    localStorage.removeItem(SESSION_KEY);
    if (!current || !current.accessToken || !isConfigured()) return;
    await authRequest("logout", {}, current.accessToken);
  };
  const getSharedCourses = () => apiRequest("shared_courses?select=course_id,is_open,student_count", { public: true });
  const getCurrentStudentRequests = () => {
    const session = VS.session.get();
    if (!session || !session.authId) return Promise.reject(new Error("Đăng nhập dùng chung để xem yêu cầu ghi danh."));
    return apiRequest("enrollment_requests?select=id,course_id,student_id,status,requested_at,reviewed_at,reviewed_by,rejection_reason&student_id=eq." + encodeURIComponent(session.authId) + "&order=requested_at.desc");
  };
  const getManagedCourseIds = () => apiRequest("rpc/get_my_managed_course_ids", { method: "POST", body: {} });
  const getManagerRequests = () => apiRequest("enrollment_requests?select=id,course_id,student_id,status,requested_at,reviewed_at,reviewed_by,rejection_reason&order=requested_at.desc");
  const getProfiles = (ids) => {
    if (!ids.length) return Promise.resolve([]);
    const filter = "in.(" + ids.map(id => encodeURIComponent(id)).join(",") + ")";
    return apiRequest("profiles?select=id,email,full_name&id=" + filter);
  };
  const requestEnrollment = (courseId) => apiRequest("rpc/request_course_enrollment", {
    method: "POST",
    body: { p_course_id: Number(courseId) }
  });
  const getSignupReviewRequests = () => apiRequest(
    "signup_review_requests?select=user_id,email,full_name,requested_role,status,requested_at,reviewed_at,review_note&order=requested_at.desc"
  );
  const getAdminProfiles = () => apiRequest(
    "profiles?select=id,email,full_name,role,status&order=full_name.asc"
  );
  const approveSignupRequest = (userId) => apiRequest("rpc/admin_approve_signup", {
    method: "POST",
    body: { p_user_id: userId }
  });
  const rejectSignupRequest = (userId, note = "") => apiRequest("rpc/admin_reject_signup", {
    method: "POST",
    body: { p_user_id: userId, p_note: String(note || "").trim() }
  });
  const getManagedStudentAccounts = () => apiRequest("rpc/get_managed_student_accounts", {
    method: "POST",
    body: {}
  });
  const manageStudentAccountStatus = (userId, status) => {
    if (!["active", "locked"].includes(status)) throw new Error("Trạng thái tài khoản không hợp lệ.");
    return apiRequest("rpc/manage_student_account_status", {
      method: "POST",
      body: { p_user_id: userId, p_status: status }
    });
  };
  const updateStudentAccountName = (userId, fullName) => apiRequest("rpc/update_student_account_name", {
    method: "POST",
    body: { p_user_id: userId, p_full_name: String(fullName || "").trim() }
  });
  const deleteStudentAccount = (userId) => apiRequest("rpc/delete_student_account", {
    method: "POST",
    body: { p_user_id: userId }
  });
  const reapproveSignupRequest = (userId) => apiRequest("rpc/admin_reapprove_signup", {
    method: "POST",
    body: { p_user_id: userId }
  });
  const setSharedAccountStatus = (userId, status) => {
    if (!["active", "locked"].includes(status)) throw new Error("Trạng thái tài khoản không hợp lệ.");
    return apiRequest("rpc/admin_set_shared_account_status", {
      method: "POST",
      body: { p_user_id: userId, p_status: status }
    });
  };
  const updateSharedAccount = (userId, fullName, role) => apiRequest("rpc/admin_update_shared_account", {
    method: "POST",
    body: { p_user_id: userId, p_full_name: String(fullName || "").trim(), p_role: role }
  });
  const deleteSharedAccount = (userId) => apiRequest("rpc/admin_delete_shared_account", {
    method: "POST",
    body: { p_user_id: userId }
  });
  const reviewEnrollment = (id, decision, reason) => {
    const rawId = String(id ?? "").trim();
    if (!/^\d+$/.test(rawId)) throw new Error("Mã yêu cầu ghi danh không hợp lệ.");
    return apiRequest("rpc/review_course_enrollment", {
      method: "POST",
      body: { p_enrollment_id: rawId, p_decision: decision, p_reason: reason || "" }
    });
  };

  VS.sharedAuth = {
    isConfigured,
    signIn,
    signUp,
    resendSignupConfirmation,
    sendPasswordReset,
    updatePassword,
    signOut,
    hasSession: () => {
      const current = readStoredAuth();
      return !!(current && current.accessToken);
    },
    getAccessToken,
    getSharedCourses,
    getCurrentStudentRequests,
    getManagedCourseIds,
    getManagerRequests,
    getProfiles,
    requestEnrollment,
    reviewEnrollment,
    getSignupReviewRequests,
    getAdminProfiles,
    approveSignupRequest,
    rejectSignupRequest,
    reapproveSignupRequest,
    getManagedStudentAccounts,
    manageStudentAccountStatus,
    updateStudentAccountName,
    deleteStudentAccount,
    setSharedAccountStatus,
    updateSharedAccount,
    deleteSharedAccount,
    getPendingStudentAccounts,
    reviewStudentAccount,
    getLessonReadProgress,
    startLessonRead,
    updateLessonReadProgress
  };

  const localLogin = VS.session.login.bind(VS.session);
  VS.session.login = (email, password) => isConfigured() ? signIn(email, password) : localLogin(email, password);
})();
