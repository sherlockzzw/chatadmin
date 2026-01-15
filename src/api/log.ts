import request from '@/utils/request'
import type { GetLogsParams, LogsResponse } from '@/types/log'

// 获取操作日志
export const getLogs = (params: GetLogsParams): Promise<LogsResponse> => {
  return request.get('/admin/log/list', { params })
}
