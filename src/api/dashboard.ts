import request from '@/utils/request'

export interface DashboardChartPoint {
  label: string
  value: number
}

export interface DashboardPieChartPoint {
  name: string
  value: number
}

export interface DashboardStatisticsData {
  total_users: number
  today_active_users: number
  today_transaction_amount: number
  pending_reviews: number
  user_growth: DashboardChartPoint[]
  transaction_breakdown: DashboardPieChartPoint[]
}

export interface DashboardStatisticsResponse {
  code: number
  msg: string
  data: DashboardStatisticsData
}

export const getDashboardStatistics = (): Promise<DashboardStatisticsResponse> => {
  return request.get('/admin/dashboard/statistics')
}
