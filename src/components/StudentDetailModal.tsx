import type { Student } from '../types/student'

interface StudentDetailModalProps {
  student: Student | null
  onClose: () => void
}

export function StudentDetailModal({
  student,
  onClose,
}: StudentDetailModalProps) {
  if (!student) {
    return null
  }

  return (
    <div className="modal-overlay" role="presentation" onClick={onClose}>
      <div
        className="modal-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="student-detail-title"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="modal-header">
          <div>
            <p className="section-label">학생 상세 정보</p>
            <h2 id="student-detail-title" className="section-title">
              {student.name}
            </h2>
          </div>
          <button className="modal-close" type="button" onClick={onClose}>
            닫기
          </button>
        </div>

        <div className="detail-grid">
          <div className="detail-item">
            <span className="detail-label">이메일</span>
            <strong>{student.email}</strong>
          </div>
          <div className="detail-item">
            <span className="detail-label">연락처</span>
            <strong>{student.phone}</strong>
          </div>
          <div className="detail-item">
            <span className="detail-label">상태</span>
            <strong>{student.status}</strong>
          </div>
          <div className="detail-item">
            <span className="detail-label">등록일</span>
            <strong>{student.joinDate}</strong>
          </div>
          <div className="detail-item detail-item-wide">
            <span className="detail-label">수강 과정</span>
            <strong>{student.courseName}</strong>
          </div>
          <div className="detail-item detail-item-wide">
            <span className="detail-label">학생 ID</span>
            <strong>STD-{String(student.id).padStart(4, '0')}</strong>
          </div>
        </div>
      </div>
    </div>
  )
}
