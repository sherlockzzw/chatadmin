// 资金配置
export interface FinanceConfig {
  recharge_enabled: boolean
  withdraw_enabled: boolean
  recharge_daily_limit: number // 单用户单日充值上限（单位：分）
  withdraw_daily_limit: number // 单用户单日提现上限（单位：分）
  withdraw_daily_count: number // 每日提现次数限制
  withdraw_fee_rate: number // 提现手续费率（单位：分）
}

export interface FinanceConfigResponse {
  code: number
  msg: string
  data: FinanceConfig
}

// 资金流水
export interface FinanceRecord {
  id: number
  user_id: number
  type: string // 类型：recharge, withdraw, redpacket_send, redpacket_receive, transfer_send, transfer_receive, fee
  amount: number // 金额（单位：分）
  balance: number // 余额（单位：分）
  related_id: number
  remark: string
  created_at: string // ISO 8601 格式时间
}

export interface GetFinanceRecordsParams {
  page: number
  page_size: number
  user_id?: number
  type?: string
  start_time?: number // Unix 时间戳（秒）
  end_time?: number // Unix 时间戳（秒）
}

export interface FinanceRecordsResponse {
  code: number
  msg: string
  data: {
    records: FinanceRecord[]
    total: number
  }
}

// 充值审核
export interface RechargeInfo {
  id: number
  user_id: number
  user_name: string
  amount: number // 金额（单位：分）
  status: string
  remark: string
  created_at: string
}

export interface GetPendingRechargesParams {
  page: number
  page_size: number
}

export interface PendingRechargesResponse {
  code: number
  msg: string
  data: {
    recharges: RechargeInfo[]
    total: number
  }
}

export interface AuditRechargeRequest {
  id: number
  action: 'approve' | 'reject'
  note?: string
}

export interface AuditRechargeResponse {
  code: number
  msg: string
  data?: {
    code: number
    message: string
  }
}

// 提现审核
export interface WithdrawInfo {
  id: number
  user_id: number
  user_name: string
  amount: number // 金额（单位：分）
  fee: number // 手续费（单位：分）
  status: string
  created_at: string
}

export interface GetPendingWithdrawsParams {
  page: number
  page_size: number
}

export interface PendingWithdrawsResponse {
  code: number
  msg: string
  data: {
    withdraws: WithdrawInfo[]
    total: number
  }
}

export interface AuditWithdrawRequest {
  id: number
  action: 'approve' | 'reject'
  note?: string
}

export interface AuditWithdrawResponse {
  code: number
  msg: string
  data?: {
    code: number
    message: string
  }
}

// 调整用户余额
export interface AdjustBalanceRequest {
  user_id: number
  amount: number // 调整金额（单位：分，正数增加，负数减少）
  reason: string
}

export interface AdjustBalanceResponse {
  code: number
  msg: string
  data?: {
    code: number
    message: string
  }
}

// 更新资金配置
export interface UpdateFinanceConfigRequest {
  recharge_enabled: boolean
  withdraw_enabled: boolean
  recharge_daily_limit: number
  withdraw_daily_limit: number
  withdraw_daily_count: number
  withdraw_fee_rate: number
}

export interface UpdateFinanceConfigResponse {
  code: number
  msg: string
  data?: {
    code: number
    message: string
  }
}
