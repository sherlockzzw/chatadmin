import request from '@/utils/request'
import type {
  GetUsageStatisticsParams,
  UsageStatisticsResponse,
  GetFinanceStatisticsParams,
  FinanceStatisticsResponse,
  GetTerminalStatisticsParams,
  TerminalStatisticsResponse,
} from '@/types/statistics'

// 获取功能使用统计
export const getUsageStatistics = (
  params?: GetUsageStatisticsParams
): Promise<UsageStatisticsResponse> => {
  return request.get('/admin/statistics/usage', { params })
}

// 获取资金流水统计
export const getFinanceStatistics = (
  params?: GetFinanceStatisticsParams
): Promise<FinanceStatisticsResponse> => {
  return request.get('/admin/statistics/finance', { params })
}

// 获取终端统计
export const getTerminalStatistics = (
  params?: GetTerminalStatisticsParams
): Promise<TerminalStatisticsResponse> => {
  return request.get('/admin/statistics/terminal', { params })
}
