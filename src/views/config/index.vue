<template>
  <div class="config-container">
    <el-card>
      <template #header>
        <span>功能配置</span>
      </template>
      <el-tabs v-model="activeTab" @tab-change="handleTabChange">
        <!-- 表情包配置 -->
        <el-tab-pane label="表情包配置" name="emoji">
          <el-form
            ref="emojiFormRef"
            :model="emojiConfig"
            :rules="emojiRules"
            label-width="200px"
            style="max-width: 600px"
          >
            <el-form-item label="允许用户自定义">
              <el-switch v-model="emojiConfig.allow_custom" />
            </el-form-item>
            <el-form-item label="最大文件大小(MB)" prop="max_size">
              <el-input-number
                v-model="emojiConfig.max_size"
                :min="1"
                :max="10"
                style="width: 200px"
              />
            </el-form-item>
            <el-form-item label="用户最大表情包数量" prop="max_count">
              <el-input-number
                v-model="emojiConfig.max_count"
                :min="1"
                :max="100"
                style="width: 200px"
              />
            </el-form-item>
            <el-form-item>
              <el-button type="primary" @click="handleEmojiSave" :loading="emojiLoading">
                保存配置
              </el-button>
            </el-form-item>
          </el-form>
        </el-tab-pane>

        <!-- 易翻译配置 -->
        <el-tab-pane label="易翻译配置" name="translate">
          <el-form
            ref="translateFormRef"
            :model="translateConfig"
            :rules="translateRules"
            label-width="200px"
            style="max-width: 800px"
          >
            <el-form-item label="全局启用">
              <el-switch v-model="translateConfig.enabled" />
            </el-form-item>
            <el-form-item label="每日调用次数限制" prop="daily_limit">
              <el-input-number
                v-model="translateConfig.daily_limit"
                :min="1"
                :max="10000"
                style="width: 200px"
              />
            </el-form-item>
            <el-form-item label="API密钥" prop="api_key">
              <el-input
                v-model="translateConfig.api_key"
                type="password"
                show-password
                placeholder="请输入API密钥"
                style="width: 400px"
              />
            </el-form-item>
            <el-form-item label="支持的语言">
              <el-select
                v-model="translateConfig.languages"
                multiple
                filterable
                allow-create
                default-first-option
                placeholder="请选择或输入语言代码"
                style="width: 400px"
              >
                <el-option
                  v-for="lang in commonLanguages"
                  :key="lang.value"
                  :label="lang.label"
                  :value="lang.value"
                />
              </el-select>
              <div style="margin-top: 8px; color: #909399; font-size: 12px">
                例如：zh-CN（中文）、en-US（英文）、ja-JP（日文）等
              </div>
            </el-form-item>
            <el-form-item>
              <el-button type="primary" @click="handleTranslateSave" :loading="translateLoading">
                保存配置
              </el-button>
            </el-form-item>
          </el-form>
        </el-tab-pane>

        <!-- 群组配置 -->
        <el-tab-pane label="群组配置" name="group">
          <el-form
            ref="groupFormRef"
            :model="groupConfig"
            :rules="groupRules"
            label-width="200px"
            style="max-width: 600px"
          >
            <el-form-item label="允许创建群组">
              <el-switch v-model="groupConfig.allow_create" />
            </el-form-item>
            <el-form-item label="群红包功能">
              <el-switch v-model="groupConfig.redpacket_enabled" />
            </el-form-item>
            <el-form-item label="群红包每日次数上限" prop="redpacket_limit">
              <el-input-number
                v-model="groupConfig.redpacket_limit"
                :min="1"
                :max="100"
                style="width: 200px"
              />
            </el-form-item>
            <el-form-item>
              <el-button type="primary" @click="handleGroupSave" :loading="groupLoading">
                保存配置
              </el-button>
            </el-form-item>
          </el-form>
        </el-tab-pane>

        <!-- 红包配置 -->
        <el-tab-pane label="红包配置" name="redpacket">
          <el-form
            ref="redPacketFormRef"
            :model="redPacketConfig"
            :rules="redPacketRules"
            label-width="200px"
            style="max-width: 800px"
          >
            <el-divider content-position="left">私聊红包</el-divider>
            <el-form-item label="金额范围（元）" prop="private_min">
              <el-input-number
                v-model="redPacketConfig.private_min"
                :min="0.01"
                :precision="2"
                :step="0.01"
                style="width: 150px"
              />
              <span style="margin: 0 10px">-</span>
              <el-input-number
                v-model="redPacketConfig.private_max"
                :min="0.01"
                :precision="2"
                :step="0.01"
                style="width: 150px"
              />
            </el-form-item>
            <el-form-item label="个数上限" prop="private_count">
              <el-input-number
                v-model="redPacketConfig.private_count"
                :min="1"
                :max="10"
                style="width: 200px"
              />
            </el-form-item>

            <el-divider content-position="left">群聊红包</el-divider>
            <el-form-item label="金额范围（元）" prop="group_min">
              <el-input-number
                v-model="redPacketConfig.group_min"
                :min="0.01"
                :precision="2"
                :step="0.01"
                style="width: 150px"
              />
              <span style="margin: 0 10px">-</span>
              <el-input-number
                v-model="redPacketConfig.group_max"
                :min="0.01"
                :precision="2"
                :step="0.01"
                style="width: 150px"
              />
            </el-form-item>
            <el-form-item label="个数上限" prop="group_count">
              <el-input-number
                v-model="redPacketConfig.group_count"
                :min="1"
                :max="10"
                style="width: 200px"
              />
            </el-form-item>
            <el-form-item>
              <el-button type="primary" @click="handleRedPacketSave" :loading="redPacketLoading">
                保存配置
              </el-button>
            </el-form-item>
          </el-form>
        </el-tab-pane>
      </el-tabs>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { ElMessage, type FormInstance, type FormRules } from 'element-plus'
import {
  getEmojiConfig,
  updateEmojiConfig,
  getTranslateConfig,
  updateTranslateConfig,
  getGroupConfig,
  updateGroupConfig,
  getRedPacketConfig,
  updateRedPacketConfig,
} from '@/api/config'
import type {
  EmojiConfig,
  TranslateConfig,
  GroupConfig,
  RedPacketConfig,
} from '@/types/config'

const activeTab = ref('emoji')
const emojiFormRef = ref<FormInstance>()
const translateFormRef = ref<FormInstance>()
const groupFormRef = ref<FormInstance>()
const redPacketFormRef = ref<FormInstance>()

// 表情包配置
const emojiLoading = ref(false)
const emojiConfig = reactive<EmojiConfig>({
  allow_custom: false,
  max_size: 5,
  max_count: 50,
})

const emojiRules: FormRules = {
  max_size: [{ required: true, message: '请输入最大文件大小', trigger: 'blur' }],
  max_count: [{ required: true, message: '请输入最大表情包数量', trigger: 'blur' }],
}

// 易翻译配置
const translateLoading = ref(false)
const translateConfig = reactive<TranslateConfig>({
  enabled: false,
  daily_limit: 100,
  api_key: '',
  languages: [],
})

const translateRules: FormRules = {
  daily_limit: [{ required: true, message: '请输入每日调用次数限制', trigger: 'blur' }],
}

// 常用语言列表
const commonLanguages = [
  { label: '中文（简体）', value: 'zh-CN' },
  { label: '中文（繁体）', value: 'zh-TW' },
  { label: '英文', value: 'en-US' },
  { label: '日文', value: 'ja-JP' },
  { label: '韩文', value: 'ko-KR' },
  { label: '法文', value: 'fr-FR' },
  { label: '德文', value: 'de-DE' },
  { label: '西班牙文', value: 'es-ES' },
  { label: '俄文', value: 'ru-RU' },
  { label: '阿拉伯文', value: 'ar-SA' },
]

// 群组配置
const groupLoading = ref(false)
const groupConfig = reactive<GroupConfig>({
  allow_create: true,
  redpacket_enabled: true,
  redpacket_limit: 10,
})

const groupRules: FormRules = {
  redpacket_limit: [{ required: true, message: '请输入群红包每日次数上限', trigger: 'blur' }],
}

// 红包配置（前端使用元，提交时转换为分）
const redPacketLoading = ref(false)
const redPacketConfig = reactive<{
  private_min: number
  private_max: number
  private_count: number
  group_min: number
  group_max: number
  group_count: number
}>({
  private_min: 0.01,
  private_max: 200,
  private_count: 1,
  group_min: 0.01,
  group_max: 500,
  group_count: 1,
})

const redPacketRules: FormRules = {
  private_min: [{ required: true, message: '请输入私聊红包最小金额', trigger: 'blur' }],
  private_max: [{ required: true, message: '请输入私聊红包最大金额', trigger: 'blur' }],
  private_count: [{ required: true, message: '请输入私聊红包个数上限', trigger: 'blur' }],
  group_min: [{ required: true, message: '请输入群聊红包最小金额', trigger: 'blur' }],
  group_max: [{ required: true, message: '请输入群聊红包最大金额', trigger: 'blur' }],
  group_count: [{ required: true, message: '请输入群聊红包个数上限', trigger: 'blur' }],
}

// 加载表情包配置
const loadEmojiConfig = async () => {
  try {
    const res = await getEmojiConfig()
    if (res.code === 200 && res.data) {
      Object.assign(emojiConfig, res.data)
    }
  } catch (error) {
    console.error('加载表情包配置失败:', error)
  }
}

// 保存表情包配置
const handleEmojiSave = async () => {
  if (!emojiFormRef.value) return
  await emojiFormRef.value.validate(async (valid) => {
    if (valid) {
      emojiLoading.value = true
      try {
        await updateEmojiConfig(emojiConfig)
        ElMessage.success('保存成功')
      } catch (error) {
        console.error('保存表情包配置失败:', error)
      } finally {
        emojiLoading.value = false
      }
    }
  })
}

// 加载易翻译配置
const loadTranslateConfig = async () => {
  try {
    const res = await getTranslateConfig()
    if (res.code === 200 && res.data) {
      Object.assign(translateConfig, res.data)
    }
  } catch (error) {
    console.error('加载易翻译配置失败:', error)
  }
}

// 保存易翻译配置
const handleTranslateSave = async () => {
  if (!translateFormRef.value) return
  await translateFormRef.value.validate(async (valid) => {
    if (valid) {
      translateLoading.value = true
      try {
        await updateTranslateConfig(translateConfig)
        ElMessage.success('保存成功')
      } catch (error) {
        console.error('保存易翻译配置失败:', error)
      } finally {
        translateLoading.value = false
      }
    }
  })
}

// 加载群组配置
const loadGroupConfig = async () => {
  try {
    const res = await getGroupConfig()
    if (res.code === 200 && res.data) {
      Object.assign(groupConfig, res.data)
    }
  } catch (error) {
    console.error('加载群组配置失败:', error)
  }
}

// 保存群组配置
const handleGroupSave = async () => {
  if (!groupFormRef.value) return
  await groupFormRef.value.validate(async (valid) => {
    if (valid) {
      groupLoading.value = true
      try {
        await updateGroupConfig(groupConfig)
        ElMessage.success('保存成功')
      } catch (error) {
        console.error('保存群组配置失败:', error)
      } finally {
        groupLoading.value = false
      }
    }
  })
}

// 加载红包配置
const loadRedPacketConfig = async () => {
  try {
    const res = await getRedPacketConfig()
    if (res.code === 200 && res.data) {
      // 将分转换为元
      Object.assign(redPacketConfig, {
        private_min: res.data.private_min / 100,
        private_max: res.data.private_max / 100,
        private_count: res.data.private_count,
        group_min: res.data.group_min / 100,
        group_max: res.data.group_max / 100,
        group_count: res.data.group_count,
      })
    }
  } catch (error) {
    console.error('加载红包配置失败:', error)
  }
}

// 保存红包配置
const handleRedPacketSave = async () => {
  if (!redPacketFormRef.value) return
  await redPacketFormRef.value.validate(async (valid) => {
    if (valid) {
      // 验证金额范围
      if (redPacketConfig.private_min >= redPacketConfig.private_max) {
        ElMessage.error('私聊红包最小金额必须小于最大金额')
        return
      }
      if (redPacketConfig.group_min >= redPacketConfig.group_max) {
        ElMessage.error('群聊红包最小金额必须小于最大金额')
        return
      }

      redPacketLoading.value = true
      try {
        await updateRedPacketConfig({
          private_min: Math.round(redPacketConfig.private_min * 100), // 转换为分
          private_max: Math.round(redPacketConfig.private_max * 100), // 转换为分
          private_count: redPacketConfig.private_count,
          group_min: Math.round(redPacketConfig.group_min * 100), // 转换为分
          group_max: Math.round(redPacketConfig.group_max * 100), // 转换为分
          group_count: redPacketConfig.group_count,
        })
        ElMessage.success('保存成功')
      } catch (error) {
        console.error('保存红包配置失败:', error)
      } finally {
        redPacketLoading.value = false
      }
    }
  })
}

// Tab 切换
const handleTabChange = (tabName: string) => {
  if (tabName === 'emoji') {
    loadEmojiConfig()
  } else if (tabName === 'translate') {
    loadTranslateConfig()
  } else if (tabName === 'group') {
    loadGroupConfig()
  } else if (tabName === 'redpacket') {
    loadRedPacketConfig()
  }
}

onMounted(() => {
  loadEmojiConfig()
})
</script>

<style scoped lang="scss">
.config-container {
  .el-divider {
    margin: 20px 0;
  }
}
</style>
