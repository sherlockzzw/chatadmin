// 违规内容
export interface ViolationInfo {
  id: number
  type: string // 类型：emoji, message 等
  user_id: number
  user_name: string
  content: string
  reason: string
  status: string
  created_at: string // ISO 8601 格式时间
}

export interface GetViolationsParams {
  page: number
  page_size: number
  type?: string
  status?: string
}

export interface ViolationsResponse {
  code: number
  msg: string
  data: {
    violations: ViolationInfo[]
    total: number
  }
}

export interface DeleteViolationRequest {
  id: number
}

export interface DeleteViolationResponse {
  code: number
  msg: string
  data?: {
    code: number
    message: string
  }
}

// 异常操作
export interface AbnormalOperationInfo {
  id: number
  type: string // 类型：高频充值、账户信息不匹配等
  user_id: number
  user_name: string
  description: string
  created_at: string
}

export interface GetAbnormalOperationsParams {
  page: number
  page_size: number
  type?: string
}

export interface AbnormalOperationsResponse {
  code: number
  msg: string
  data: {
    operations: AbnormalOperationInfo[]
    total: number
  }
}

export interface BlockAbnormalOperationRequest {
  id: number
  reason?: string
}

export interface BlockAbnormalOperationResponse {
  code: number
  msg: string
  data?: {
    code: number
    message: string
  }
}
