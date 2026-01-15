import request from '@/utils/request'
import type {
  FinanceConfigResponse,
  GetFinanceRecordsParams,
  FinanceRecordsResponse,
  GetPendingRechargesParams,
  PendingRechargesResponse,
  AuditRechargeRequest,
  AuditRechargeResponse,
  GetPendingWithdrawsParams,
  PendingWithdrawsResponse,
  AuditWithdrawRequest,
  AuditWithdrawResponse,
  AdjustBalanceRequest,
  AdjustBalanceResponse,
  UpdateFinanceConfigRequest,
  UpdateFinanceConfigResponse,
} from '@/types/finance'

// 获取资金配置
export const getFinanceConfig = (): Promise<FinanceConfigResponse> => {
  return request.get('/admin/finance/config')
}

// 更新资金配置
export const updateFinanceConfig = (
  data: UpdateFinanceConfigRequest
): Promise<UpdateFinanceConfigResponse> => {
  return request.post('/admin/finance/config', data)
}

// 获取资金流水
export const getFinanceRecords = (
  params: GetFinanceRecordsParams
): Promise<FinanceRecordsResponse> => {
  return request.get('/admin/finance/records', { params })
}

// 获取待审核充值
export const getPendingRecharges = (
  params: GetPendingRechargesParams
): Promise<PendingRechargesResponse> => {
  return request.get('/admin/finance/recharge/pending', { params })
}

// 审核充值
export const auditRecharge = (data: AuditRechargeRequest): Promise<AuditRechargeResponse> => {
  return request.post('/admin/finance/recharge/audit', data)
}

// 获取待审核提现
export const getPendingWithdraws = (
  params: GetPendingWithdrawsParams
): Promise<PendingWithdrawsResponse> => {
  return request.get('/admin/finance/withdraw/pending', { params })
}

// 审核提现
export const auditWithdraw = (data: AuditWithdrawRequest): Promise<AuditWithdrawResponse> => {
  return request.post('/admin/finance/withdraw/audit', data)
}

// 调整用户余额
export const adjustBalance = (data: AdjustBalanceRequest): Promise<AdjustBalanceResponse> => {
  return request.post('/admin/finance/balance/adjust', data)
}
