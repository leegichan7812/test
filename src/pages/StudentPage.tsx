import { useEffect, useMemo, useState } from 'react'
import { StudentDetailModal } from '../components/StudentDetailModal'
import { StudentFilter } from '../components/StudentFilter'
import { StudentTable } from '../components/StudentTable'
import { students } from '../mocks/students'
import type { Student, StudentStatus } from '../types/student'

const PAGE_SIZE = 5

export function StudentPage() {
  const [keyword, setKeyword] = useState('')
  const [status, setStatus] = useState<'전체' | StudentStatus>('전체')
  const [currentPage, setCurrentPage] = useState(1)
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  const filteredStudents = useMemo(() => {
    return students.filter((student) => {
      const matchesKeyword = student.name
        .toLowerCase()
        .includes(keyword.trim().toLowerCase())
      const matchesStatus = status === '전체' || student.status === status

      return matchesKeyword && matchesStatus
    })
  }, [keyword, status])

  const totalPages = Math.max(1, Math.ceil(filteredStudents.length / PAGE_SIZE))

  const paginatedStudents = useMemo(() => {
    const startIndex = (currentPage - 1) * PAGE_SIZE
    const endIndex = startIndex + PAGE_SIZE

    return filteredStudents.slice(startIndex, endIndex)
  }, [currentPage, filteredStudents])

  useEffect(() => {
    setCurrentPage(1)
  }, [keyword, status])

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages)
    }
  }, [currentPage, totalPages])

  useEffect(() => {
    setIsLoading(true)

    const timer = window.setTimeout(() => {
      setIsLoading(false)
    }, 500)

    return () => window.clearTimeout(timer)
  }, [keyword, status, currentPage])

  return (
    <main className="student-page">
      <section className="hero-panel">
        <div>
          <p className="hero-kicker">Admin Dashboard</p>
          <h1>학생 목록 관리자</h1>
          <p className="hero-description">
            검색, 상태 필터, 페이지네이션, 상세 모달을 포함한 프론트엔드
            목업입니다.
          </p>
        </div>

        <div className="hero-stats">
          <div className="stat-card">
            <span className="stat-label">전체 학생</span>
            <strong>{students.length}명</strong>
          </div>
          <div className="stat-card">
            <span className="stat-label">현재 결과</span>
            <strong>{filteredStudents.length}명</strong>
          </div>
        </div>
      </section>

      <StudentFilter
        keyword={keyword}
        status={status}
        onKeywordChange={setKeyword}
        onStatusChange={setStatus}
      />

      <StudentTable
        students={paginatedStudents}
        currentPage={currentPage}
        totalPages={totalPages}
        totalCount={filteredStudents.length}
        isLoading={isLoading}
        onPageChange={setCurrentPage}
        onDetailClick={setSelectedStudent}
      />

      <StudentDetailModal
        student={selectedStudent}
        onClose={() => setSelectedStudent(null)}
      />
    </main>
  )
}
