// 功能使用统计
export interface GetUsageStatisticsParams {
  start_time?: number // Unix 时间戳（秒）
  end_time?: number // Unix 时间戳（秒）
}

export interface UsageStatisticsResponse {
  code: number
  msg: string
  data: {
    usage_data: Record<string, number>
  }
}

// 资金流水统计
export interface GetFinanceStatisticsParams {
  start_time?: number // Unix 时间戳（秒）
  end_time?: number // Unix 时间戳（秒）
}

export interface FinanceStatisticsResponse {
  code: number
  msg: string
  data: {
    total_recharge: number // 总充值（单位：分）
    total_withdraw: number // 总提现（单位：分）
    total_redpacket: number // 总红包（单位：分）
    total_transfer: number // 总转账（单位：分）
  }
}

// 终端统计
export interface GetTerminalStatisticsParams {
  start_time?: number // Unix 时间戳（秒）
  end_time?: number // Unix 时间戳（秒）
}

export interface TerminalStatisticsResponse {
  code: number
  msg: string
  data: {
    terminal_data: Record<string, number>
  }
}
