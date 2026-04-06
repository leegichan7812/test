import type { StudentStatus } from '../types/student'

interface StudentFilterProps {
  keyword: string
  status: '전체' | StudentStatus
  onKeywordChange: (value: string) => void
  onStatusChange: (value: '전체' | StudentStatus) => void
}

const statusOptions: Array<'전체' | StudentStatus> = ['전체', '재학', '휴학', '수료']

export function StudentFilter({
  keyword,
  status,
  onKeywordChange,
  onStatusChange,
}: StudentFilterProps) {
  return (
    <section className="panel filter-panel">
      <div>
        <p className="section-label">검색 및 필터</p>
        <h2 className="section-title">학생 목록 조회</h2>
      </div>

      <div className="filter-grid">
        <label className="field">
          <span className="field-label">이름 검색</span>
          <input
            className="field-input"
            type="text"
            value={keyword}
            onChange={(event) => onKeywordChange(event.target.value)}
            placeholder="학생 이름을 입력하세요"
          />
        </label>

        <label className="field">
          <span className="field-label">상태 필터</span>
          <select
            className="field-input"
            value={status}
            onChange={(event) =>
              onStatusChange(event.target.value as '전체' | StudentStatus)
            }
          >
            {statusOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
      </div>
    </section>
  )
}
