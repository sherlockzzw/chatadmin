// 操作日志
export interface LogInfo {
  id: number
  admin_id: number
  admin_name: string
  action_type: string // 操作类型
  description: string // 操作描述
  target_type: string // 目标类型
  target_id: number
  ip_address: string
  created_at: string // ISO 8601 格式时间
}

export interface GetLogsParams {
  page: number
  page_size: number
  action_type?: string
  target_type?: string
  start_time?: number // Unix 时间戳（秒）
  end_time?: number // Unix 时间戳（秒）
}

export interface LogsResponse {
  code: number
  msg: string
  data: {
    logs: LogInfo[]
    total: number
  }
}
