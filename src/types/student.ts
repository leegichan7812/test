export type StudentStatus = '재학' | '휴학' | '수료'

export interface Student {
  id: number
  name: string
  email: string
  phone: string
  status: StudentStatus
  joinDate: string
  courseName: string
}
