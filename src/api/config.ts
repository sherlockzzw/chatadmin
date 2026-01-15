import request from '@/utils/request'
import type {
  EmojiConfigResponse,
  UpdateEmojiConfigRequest,
  UpdateEmojiConfigResponse,
  TranslateConfigResponse,
  UpdateTranslateConfigRequest,
  UpdateTranslateConfigResponse,
  GroupConfigResponse,
  UpdateGroupConfigRequest,
  UpdateGroupConfigResponse,
  RedPacketConfigResponse,
  UpdateRedPacketConfigRequest,
  UpdateRedPacketConfigResponse,
} from '@/types/config'

// 获取表情包配置
export const getEmojiConfig = (): Promise<EmojiConfigResponse> => {
  return request.get('/admin/config/emoji')
}

// 更新表情包配置
export const updateEmojiConfig = (
  data: UpdateEmojiConfigRequest
): Promise<UpdateEmojiConfigResponse> => {
  return request.post('/admin/config/emoji', data)
}

// 获取易翻译配置
export const getTranslateConfig = (): Promise<TranslateConfigResponse> => {
  return request.get('/admin/config/translate')
}

// 更新易翻译配置
export const updateTranslateConfig = (
  data: UpdateTranslateConfigRequest
): Promise<UpdateTranslateConfigResponse> => {
  return request.post('/admin/config/translate', data)
}

// 获取群组配置
export const getGroupConfig = (): Promise<GroupConfigResponse> => {
  return request.get('/admin/config/group')
}

// 更新群组配置
export const updateGroupConfig = (
  data: UpdateGroupConfigRequest
): Promise<UpdateGroupConfigResponse> => {
  return request.post('/admin/config/group', data)
}

// 获取红包配置
export const getRedPacketConfig = (): Promise<RedPacketConfigResponse> => {
  return request.get('/admin/config/redpacket')
}

// 更新红包配置
export const updateRedPacketConfig = (
  data: UpdateRedPacketConfigRequest
): Promise<UpdateRedPacketConfigResponse> => {
  return request.post('/admin/config/redpacket', data)
}
