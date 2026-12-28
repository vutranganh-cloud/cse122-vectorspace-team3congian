(function () {
  const VS = (window.VS = window.VS || {});
  const DB_KEY = "vs_db_v1";
  const sharedState = { courseIds: null, courses: [], studentRequests: [], managerRequests: [] };

  const isSharedMode = () => !!(VS.sharedAuth && VS.sharedAuth.isConfigured());
  const dbWithEnrollments = () => {
    const db = VS.db();
    if (!Array.isArray(db.enrollments)) db.enrollments = [];
    return db;
  };
  const getCourse = (db, courseId) => {
    const course = db.courses.find((item) => item.id === courseId);
    if (!course) throw new Error("Không tìm thấy khóa học.");
    return course;
  };
  const requireStudent = () => {
    const user = VS.user();
    if (!user || user.role !== "student" || user.status !== "active") {
      throw new Error("Chỉ sinh viên có tài khoản hoạt động mới được gửi yêu cầu ghi danh.");
    }
    return user;
  };
  const requireManager = (course) => {
    const user = VS.user();
    if (!user || !["teacher", "admin"].includes(user.role)) {
      throw new Error("Bạn không có quyền xử lý yêu cầu ghi danh.");
    }
    if (user.role === "teacher" && course.lecturerId !== user.id) {
      throw new Error("Giảng viên chỉ được xử lý yêu cầu của lớp mình phụ trách.");
    }
    return user;
  };
  const persist = (db, snapshot) => {
    const serialized = JSON.stringify(db);
    try {
      localStorage.setItem(DB_KEY, serialized);
    } catch (error) {
      Object.keys(db).forEach((key) => delete db[key]);
      Object.assign(db, snapshot);
      throw new Error("Không thể lưu yêu cầu ghi danh. Bộ nhớ trình duyệt có thể đã đầy.");
    }
  };

  const fromSharedRecord = (record, student) => ({
    id: record.id,
    courseId: Number(record.course_id),
    studentId: record.student_id,
    status: record.status,
    requestedAt: record.requested_at,
    reviewedAt: record.reviewed_at,
    reviewedBy: record.reviewed_by,
    rejectionReason: record.rejection_reason || "",
    student: student ? { name: student.full_name, email: student.email } : null
  });

  const getForStudent = (courseId, studentId) => {
    if (isSharedMode()) {
      const session = VS.session.get();
      const sharedId = session && session.authId;
      return sharedState.studentRequests.find((item) =>
        item.courseId === Number(courseId) && item.studentId === (sharedId || studentId)
      ) || null;
    }
    const db = dbWithEnrollments();
    return db.enrollments.find((item) => item.courseId === courseId && item.studentId === studentId) || null;
  };

  const managedCourses = () => {
    const db = dbWithEnrollments();
    if (isSharedMode()) {
      const ids = new Set(sharedState.courseIds || []);
      return db.courses.filter((course) => ids.has(course.id));
    }
    const user = VS.user();
    if (!user || !["teacher", "admin"].includes(user.role)) {
      throw new Error("Bạn không có quyền xem yêu cầu ghi danh.");
    }
    return db.courses.filter((course) => user.role === "admin" || course.lecturerId === user.id);
  };
  const listForManager = () => {
    if (isSharedMode()) return sharedState.managerRequests.slice();
    const managedCourseIds = new Set(managedCourses().map((course) => course.id));
    const db = dbWithEnrollments();
    return db.enrollments
      .filter((item) => managedCourseIds.has(item.courseId))
      .slice()
      .sort((a, b) => String(b.requestedAt).localeCompare(String(a.requestedAt)));
  };

  const refreshCourseData = async () => {
    if (!isSharedMode()) return;
    const records = await VS.sharedAuth.getSharedCourses();
    sharedState.courses = records;
    if (VS.sharedAuth.hasSession()) await refreshStudentRequests();
  };
  const refreshStudentRequests = async () => {
    if (!isSharedMode() || !VS.sharedAuth.hasSession()) {
      sharedState.studentRequests = [];
      return [];
    }
    const records = await VS.sharedAuth.getCurrentStudentRequests();
    sharedState.studentRequests = records.map((record) => fromSharedRecord(record));
    return sharedState.studentRequests;
  };
  const refreshManagerRequests = async () => {
    if (!isSharedMode()) return;
    const [courseRows, requestRows] = await Promise.all([
      VS.sharedAuth.getManagedCourseIds(),
      VS.sharedAuth.getManagerRequests()
    ]);
    sharedState.courseIds = courseRows.map((record) => Number(record.course_id));
    const profiles = await VS.sharedAuth.getProfiles(Array.from(new Set(requestRows.map((record) => record.student_id))));
    const profilesById = new Map(profiles.map((profile) => [profile.id, profile]));
    sharedState.managerRequests = requestRows
      .map((record) => fromSharedRecord(record, profilesById.get(record.student_id)))
      .sort((a, b) => String(b.requestedAt).localeCompare(String(a.requestedAt)));
    return sharedState.managerRequests;
  };
  const isCourseOpen = (course) => {
    if (!isSharedMode()) return course.status === "active";
    const sharedCourse = sharedState.courses.find((item) => Number(item.course_id) === course.id);
    return sharedCourse ? sharedCourse.is_open : course.status === "active";
  };
  const studentCount = (course) => {
    if (!isSharedMode()) return course.students;
    const sharedCourse = sharedState.courses.find((item) => Number(item.course_id) === course.id);
    return sharedCourse ? sharedCourse.student_count : course.students;
  };

  const request = (courseId) => {
    const student = requireStudent();
    const db = dbWithEnrollments();
    const course = getCourse(db, courseId);
    if (!isCourseOpen(course)) throw new Error("Khóa học hiện chưa mở ghi danh.");
    if (isSharedMode()) {
      const session = VS.session.get();
      if (!session || !session.authId || !VS.sharedAuth.hasSession()) {
        throw new Error("Hãy đăng nhập bằng tài khoản dùng chung trước khi gửi yêu cầu.");
      }
      return VS.sharedAuth.requestEnrollment(courseId).then(async (record) => {
        await refreshStudentRequests();
        return fromSharedRecord(record);
      });
    }

    const existing = db.enrollments.find((item) => item.courseId === courseId && item.studentId === student.id);
    if (existing && existing.status === "pending") throw new Error("Yêu cầu ghi danh của bạn đang chờ giảng viên duyệt.");
    if (existing && existing.status === "approved") throw new Error("Bạn đã được ghi danh vào lớp này.");
    if (existing && existing.status !== "rejected") throw new Error("Trạng thái ghi danh không hợp lệ.");

    const snapshot = JSON.parse(JSON.stringify(db));
    if (existing) {
      existing.status = "pending";
      existing.requestedAt = VS.now();
      delete existing.reviewedAt;
      delete existing.reviewedBy;
      delete existing.rejectionReason;
    } else {
      db.enrollments.push({
        id: VS.uid("enrollments"),
        courseId,
        studentId: student.id,
        status: "pending",
        requestedAt: VS.now()
      });
    }
    persist(db, snapshot);
    return existing || db.enrollments[db.enrollments.length - 1];
  };

  const review = (enrollmentId, decision, reason = "") => {
    if (!["approve", "reject"].includes(decision)) throw new Error("Lựa chọn xử lý yêu cầu không hợp lệ.");
    if (isSharedMode()) {
      const session = VS.session.get();
      if (!session || !session.authId || !VS.sharedAuth.hasSession()) {
        throw new Error("Hãy đăng nhập bằng tài khoản dùng chung để xử lý yêu cầu.");
      }
      if (String(reason || "").trim().length > 240) {
        throw new Error("Lý do từ chối không được vượt quá 240 ký tự.");
      }
      return VS.sharedAuth.reviewEnrollment(enrollmentId, decision, String(reason || "").trim())
        .then(async (record) => {
          await Promise.all([refreshManagerRequests(), refreshCourseData()]);
          return fromSharedRecord(record);
        });
    }
    const db = dbWithEnrollments();
    const enrollment = db.enrollments.find((item) => item.id === enrollmentId);
    if (!enrollment) throw new Error("Không tìm thấy yêu cầu ghi danh.");
    if (enrollment.status !== "pending") throw new Error("Yêu cầu này đã được xử lý.");

    const course = getCourse(db, enrollment.courseId);
    const manager = requireManager(course);
    const student = db.users.find((item) => item.id === enrollment.studentId);
    if (!student || student.role !== "student" || student.status !== "active") {
      throw new Error("Sinh viên không còn tài khoản hoạt động; hãy kiểm tra trạng thái tài khoản trước.");
    }

    const rejectionReason = String(reason || "").trim();
    if (decision === "reject" && rejectionReason.length > 240) {
      throw new Error("Lý do từ chối không được vượt quá 240 ký tự.");
    }

    const snapshot = JSON.parse(JSON.stringify(db));
    enrollment.status = decision === "approve" ? "approved" : "rejected";
    enrollment.reviewedAt = VS.now();
    enrollment.reviewedBy = manager.id;
    enrollment.rejectionReason = decision === "reject" ? rejectionReason : "";
    if (decision === "approve") course.students = (Number(course.students) || 0) + 1;
    persist(db, snapshot);
    return enrollment;
  };

  VS.enrollments = {
    getForStudent,
    listForManager,
    managedCourses,
    isSharedMode,
    isCourseOpen,
    studentCount,
    refreshCourseData,
    refreshManagerRequests,
    refreshStudentRequests,
    request,
    review
  };
})();
