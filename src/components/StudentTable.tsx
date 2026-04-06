import type { Student, StudentStatus } from '../types/student'

interface StudentTableProps {
  students: Student[]
  currentPage: number
  totalPages: number
  totalCount: number
  isLoading: boolean
  onPageChange: (page: number) => void
  onDetailClick: (student: Student) => void
}

const statusClassName: Record<StudentStatus, string> = {
  재학: 'status-badge status-active',
  휴학: 'status-badge status-break',
  수료: 'status-badge status-complete',
}

export function StudentTable({
  students,
  currentPage,
  totalPages,
  totalCount,
  isLoading,
  onPageChange,
  onDetailClick,
}: StudentTableProps) {
  const pageNumbers = Array.from({ length: totalPages }, (_, index) => index + 1)

  return (
    <section className="panel table-panel">
      <div className="table-header">
        <div>
          <p className="section-label">학생 현황</p>
          <h2 className="section-title">전체 {totalCount}명</h2>
        </div>
        <p className="helper-text">이름 검색과 상태 필터 결과가 실시간 반영됩니다.</p>
      </div>

      {isLoading ? (
        <div className="loading-box" role="status" aria-live="polite">
          <div className="loading-spinner" />
          <p>학생 데이터를 불러오는 중입니다.</p>
        </div>
      ) : students.length === 0 ? (
        <div className="empty-state">
          <h3>조건에 맞는 학생이 없습니다.</h3>
          <p>검색어를 바꾸거나 다른 상태 필터를 선택해보세요.</p>
        </div>
      ) : (
        <>
          <div className="table-wrap">
            <table className="student-table">
              <thead>
                <tr>
                  <th>이름</th>
                  <th>이메일</th>
                  <th>연락처</th>
                  <th>과정명</th>
                  <th>상태</th>
                  <th>등록일</th>
                  <th>상세</th>
                </tr>
              </thead>
              <tbody>
                {students.map((student) => (
                  <tr key={student.id}>
                    <td>{student.name}</td>
                    <td>{student.email}</td>
                    <td>{student.phone}</td>
                    <td>{student.courseName}</td>
                    <td>
                      <span className={statusClassName[student.status]}>
                        {student.status}
                      </span>
                    </td>
                    <td>{student.joinDate}</td>
                    <td>
                      <button
                        className="detail-button"
                        type="button"
                        onClick={() => onDetailClick(student)}
                      >
                        상세 보기
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="pagination">
            <button
              className="page-button"
              type="button"
              onClick={() => onPageChange(currentPage - 1)}
              disabled={currentPage === 1}
            >
              이전
            </button>

            {pageNumbers.map((pageNumber) => (
              <button
                key={pageNumber}
                className={
                  pageNumber === currentPage
                    ? 'page-button page-button-active'
                    : 'page-button'
                }
                type="button"
                onClick={() => onPageChange(pageNumber)}
              >
                {pageNumber}
              </button>
            ))}

            <button
              className="page-button"
              type="button"
              onClick={() => onPageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
            >
              다음
            </button>
          </div>
        </>
      )}
    </section>
  )
}
