# Hợp đồng đích M1–M2

Giữ MPA vì 23 URL đã có, tải trực tiếp và dùng Back được. Dùng chung js/api.js qua service. Mỗi trang khởi tạo store → đọc session → kiểm role và quyền trên bản ghi → render. Khách G01–03 và C01–03, học thử chỉ bản công bố. C04–06 theo chính chủ, trang lỗi công khai. S theo ghi danh, T theo lớp được giao, A quản trị. Không tin role từ URL. Sai quyền chuyển 403, thiếu ID chuyển 404. Chặn ở service cả khi gọi trực tiếp. Đây là mô phỏng cục bộ.

Giữ vs_db_v1 và vs_session_v1. Đề xuất schemaVersion 2. Khi thiếu DB nạp js/data.js một lần với 4 vai trò kể cả khách ẩn danh, một lớp, 3 bài mẫu và L25, bài nháp, bài đã giao và hồ sơ chờ duyệt. Với DB cũ, sao lưu, đổi locked → disabled qua adapter hai chiều, giữ ID và tiến độ, kiểm FK rồi ghi một lần. Phiên bản lạ dừng ghi. Reset phải xác nhận.

User → enrollment ← course → chapter → lesson → block. Progress duy nhất theo userId + lessonId dù vào từ D hay L. Assignment/exam → attempt → submission → grade. Giao dịch nộp lưu snapshot đề và tạo thông báo, không ghi điểm một phần.

| Entity | Trường cốt lõi (mở rộng hợp lý) | CRUD & quy tắc |
|---|---|---|
| `users` + `students` (profile hoặc join 1-1) | id, email, displayName, role, status=pending/active/rejected/disabled, demoCredential hoặc cơ chế mock, reason, createdAt, updatedAt | Admin CRUD mềm/duyệt; owner sửa hồ sơ; email unique; role enum; profile tiến độ lấy từ quan hệ |
| `courses` | id,title,description,semester,year,status,lecturerIds,syllabus, sourceLectureIds, proposedPeriods=45, createdAt | Admin C/R/U/archive, khóa active mới enroll; seed ≥1 khóa chính và 2 khóa/học kỳ mẫu để lọc nếu cần |
| `chapters` | id,courseId,title,order,status,prerequisites | Admin C/R/U/archive, reorder không mất liên kết |
| `lessons` | id,courseId,chapterId,order,slug,title,summary, status=draft/published/closed/archived, prerequisites, duration, objectives, contentBlocks (visual/academic/proof/codeExamples/simConfig), keyTerms, simulationIds, questionIds, projectLink, sourceLectureIds, sourceRefs, coverageKind, version | GV C/R/U/close, validate publish; 40 bài chuẩn có nội dung và quan hệ đúng; thêm bản nháp để demo |
| `sourceLectures` / `sourceMap` | id=D01…D14, document, physicalPageStart/End, sourceTitle, proposedPeriods, topicIds, lessonBlockLinks, sourceRefs, testIds, reviewStatus | seed 14 bài, tổng đề xuất 45 tiết; truy xuất tới microblock và lab; giảng viên duyệt, chỉnh lịch, không sửa phạm vi tài liệu gốc |
| `simulations` | id,slug,kind,labModuleKey,allowedDimensions,defaultParams,presets,taskDefinitions,lessonIds | Registry gồm 24 lab; config an toàn, không thực thi JS do người dùng nhập |
| `classes` | id,courseId,name,lecturerId,semester,status | Admin/GV theo scope; cần có lớp để giao/chấm |
| `enrollments` | id,studentId,courseId,classId,status=pending/active/rejected/cancelled, enrolledAt | SV C/cancel khi được phép, admin/GV duyệt theo policy; unique student-course |
| `questions` | id,lessonId,conceptIds,type,content,options,expectedAnswer,tolerance,solutionSteps,hintLevels,misconceptionTags,difficulty,skillLevel,points,rubric,status | GV C/R/U/archive; khách quan có kiểm thử; đáp án mock không trình bày trước khi nộp |
| `assignments` | id,courseId,classIds,lessonId,title,instructions,questionIds,difficulty,startAt,dueAt,latePolicy,status,rubric | GV C/R/U/close/cancel, validate ngày/point/permissions |
| `exams` | id,courseId,classIds,title,questionIds,durationMinutes,startAt,endAt,maxAttempts,resultPolicy,status | GV CRUD mềm; giữ snapshot cho attempt |
| `attempts` | id,studentId,lessonId/assignmentId/examId,startedAt,deadlineAt,answers,steps,predictions,selfExplanation,status=draft/in_progress/submitted/expired,updatedAt | SV create/update trước nộp, đúng owner, trạng thái hợp lệ; lưu từng bước; timer tuyệt đối |
| `submissions` | id,attemptId,studentId,assignmentId/examId,questionSnapshot,answers,scoreAuto,scoreManual,maxScore,status=submitted/pending_grading/graded/published/void,feedback,rubricScores,submittedAt,gradedAt,publishedAt | C một lần/attempt, GV R/U đúng scope; void có lý do; không chỉnh sửa answer sau submit |
| `progress` | id,studentId,lessonId,status=not_started/in_progress/viewed/completed,conceptSkillScores,lastBlock,lastActivity,masteryState,completedAt | SV R/U qua learning engine, unique student-lesson, tách completed và mastery |
| `labAttempts` | id,studentId,simulationId,lessonId,taskId,prediction,params,actualOutcome,explanation,passed,createdAt | C, R own/GV scope; evaluateTask thật, không chấm “đã kéo” là đúng |
| `flashcards` / `reviews` | card id, lessonId, conceptId, front, back, example, misconception; review id,studentId,cardId,dueAt,lastReviewAt,rating,intervalDays,successCount | ≥80 card seed; review create/update, lịch thật sau feedback |
| `notifications` | id,userId,kind,title,body,entityId,href,readAt,createdAt | C từ nghiệp vụ, R/U read owner; sanitize href, chỉ internal routes |
| `xpEvents` | id,studentId,sourceType,sourceId,reason,xp,createdAt | C idempotent, totals derived; không cộng vô hạn |
| `stuckMarkers` | id,studentId,lessonId,blockId,conceptId,note,status=open/resolved,createdAt,resolvedAt | SV C/R/U/D owner, unique block/learner; review suggestion, GV chỉ tổng hợp trong lớp |
| `challengeAttempts` | id,studentId,challengeId,level,params,prediction,explanations,rubric,stars,passed,createdAt | Lưu kết quả Tháp Giải Đố; XP idempotent, cho luyện lại |
| `notes` / `bookmarks` | id,studentId,lessonId,blockId,body,updatedAt | C/R/U/D owner; optional text export; không cho HTML script |
| `settings` | id,userId hoặc scope global,theme,reduceMotion,fontScale,remindersEnabled,defaults | User own / admin global; validate; áp dụng thật |

| Đối tượng | Chuyển trạng thái cho phép | Điều kiện/UI |
|---|---|---|
| User | pending→active/rejected; active↔disabled; rejected→pending nếu gửi lại | Admin confirm/lý do; phiên active bị disable không dùng được |
| Course/Chapter | draft→active→archived, archived→active nếu hợp lệ | Kiểm cha/con và scope; archive giữ lịch sử |
| Lesson | draft→published→closed/archive; sửa draft/version và publish lại | Không publish nếu thiếu field bắt buộc/prerequisite/lab hợp lệ; lịch sử version giữ được |
| Assignment/Exam | draft→published→closed/cancelled | Chọn lớp, câu hỏi, total points/date; đóng ngăn attempt mới, không mất bản nộp |
| Enrollment | pending→active/rejected; active→cancelled khi được phép | Policy demo rõ (auto-approve hoặc admin/GV approve), không trùng |
| Attempt | draft/in_progress→submitted hoặc expired→submission (theo chính sách đề) | Timer server-clock mô phỏng, idempotent, không sửa sau submit |
| Submission | submitted→pending_grading/graded→published; void admin/GV có quyền | Rubric, điểm hợp lệ, note, publish rõ; thống kê và notification đồng bộ |
| Progress | not_started→in_progress→viewed/completed; mastery riêng theo evidence | Không tính click thành hiểu bài; retake cập nhật năng lực và lịch ôn |

`db.json` là seed có schema rõ. Tạo `js/api.js` hoặc `services/mock-api.js` với CRUD async Promise; `list(entity,{filters,sort,search,page,...})`, `get`, `create`, `update`, `archive`, `runTransaction` hoặc equivalent; tất cả trang dùng cùng adapter, không thao tác từng nguồn dữ liệu rời. Driver mặc định LocalStorage có namespace và schemaVersion, seed chỉ lần đầu, migrate khi thay đổi; hỗ trợ reset demo có xác nhận, không reset sau mỗi reload. Có thể có JSON Server driver theo config, ghi lệnh chạy và giới hạn. Delay nhỏ và lỗi mô phỏng **theo tùy chọn xác định được**, không random làm demo flaky. Hỗ trợ trạng thái 404, 403, 409, 422, 500 mô phỏng, catch thân thiện, retry, không làm mất input. Tạo service layer cho auth/learning/content/assessment/admin; phân quyền tại service trước khi đọc/ghi. Lưu ISO timestamps, ID ổn định, time zone hiển thị Asia/Ho_Chi_Minh (cấu hình), sort order; quan hệ FK kiểm hợp lệ; grade/progress aggregates không hard-code.

list trả {items,total,page}, get(entity,id) trả bản ghi, create(entity,data), update(entity,id,patch,revision) và archive(entity,id) trả bản ghi mới. runTransaction(fn) sửa bản sao, kiểm khóa và revision, commit hoặc rollback. Lỗi {status,code,fields,message}. Ví dụ update lessons L02 từ draft sang published cần chủ lớp và nội dung hợp lệ. Sai quyền 403, trùng revision cũ 409, thiếu tiêu đề 422. 500 khi hết dung lượng, giữ form để thử lại. Không lưu mật khẩu thật.
