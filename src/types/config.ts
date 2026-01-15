// 表情包配置
export interface EmojiConfig {
  allow_custom: boolean
  max_size: number // 最大文件大小（MB）
  max_count: number // 用户最大表情包数量
}

export interface EmojiConfigResponse {
  code: number
  msg: string
  data: EmojiConfig
}

export interface UpdateEmojiConfigRequest {
  allow_custom: boolean
  max_size: number
  max_count: number
}

export interface UpdateEmojiConfigResponse {
  code: number
  msg: string
  data?: {
    code: number
    message: string
  }
}

// 易翻译配置
export interface TranslateConfig {
  enabled: boolean
  daily_limit: number // 每日调用次数限制
  api_key: string
  languages: string[] // 支持的语言列表
}

export interface TranslateConfigResponse {
  code: number
  msg: string
  data: TranslateConfig
}

export interface UpdateTranslateConfigRequest {
  enabled: boolean
  daily_limit: number
  api_key: string
  languages: string[]
}

export interface UpdateTranslateConfigResponse {
  code: number
  msg: string
  data?: {
    code: number
    message: string
  }
}

// 群组配置
export interface GroupConfig {
  allow_create: boolean
  redpacket_enabled: boolean
  redpacket_limit: number // 群红包每日次数上限
}

export interface GroupConfigResponse {
  code: number
  msg: string
  data: GroupConfig
}

export interface UpdateGroupConfigRequest {
  allow_create: boolean
  redpacket_enabled: boolean
  redpacket_limit: number
}

export interface UpdateGroupConfigResponse {
  code: number
  msg: string
  data?: {
    code: number
    message: string
  }
}

// 红包配置（金额单位：分）
export interface RedPacketConfig {
  private_min: number // 私聊红包最小金额（分）
  private_max: number // 私聊红包最大金额（分）
  private_count: number // 私聊红包个数上限
  group_min: number // 群聊红包最小金额（分）
  group_max: number // 群聊红包最大金额（分）
  group_count: number // 群聊红包个数上限
}

export interface RedPacketConfigResponse {
  code: number
  msg: string
  data: RedPacketConfig
}

export interface UpdateRedPacketConfigRequest {
  private_min: number // 私聊红包最小金额（分）
  private_max: number // 私聊红包最大金额（分）
  private_count: number
  group_min: number // 群聊红包最小金额（分）
  group_max: number // 群聊红包最大金额（分）
  group_count: number
}

export interface UpdateRedPacketConfigResponse {
  code: number
  msg: string
  data?: {
    code: number
    message: string
  }
}
