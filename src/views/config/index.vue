<template>
  <div class="config-container">
    <el-card>
      <template #header>
        <span>功能配置</span>
      </template>
      <el-tabs v-model="activeTab">
        <el-tab-pane label="表情包配置" name="emoji">
          <el-form :model="emojiConfig" label-width="200px">
            <el-form-item label="允许用户自定义">
              <el-switch v-model="emojiConfig.allowCustom" />
            </el-form-item>
            <el-form-item label="文件大小限制(MB)">
              <el-input-number v-model="emojiConfig.maxSize" :min="1" :max="10" />
            </el-form-item>
            <el-form-item>
              <el-button type="primary" @click="handleSave">保存</el-button>
            </el-form-item>
          </el-form>
        </el-tab-pane>
        <el-tab-pane label="易翻译配置" name="translate">
          <el-form :model="translateConfig" label-width="200px">
            <el-form-item label="全局启用">
              <el-switch v-model="translateConfig.enabled" />
            </el-form-item>
            <el-form-item label="每日调用次数限制">
              <el-input-number v-model="translateConfig.dailyLimit" :min="1" />
            </el-form-item>
            <el-form-item>
              <el-button type="primary" @click="handleSave">保存</el-button>
            </el-form-item>
          </el-form>
        </el-tab-pane>
        <el-tab-pane label="群组配置" name="group">
          <el-form :model="groupConfig" label-width="200px">
            <el-form-item label="允许创建群组">
              <el-switch v-model="groupConfig.allowCreate" />
            </el-form-item>
            <el-form-item label="群红包每日次数上限">
              <el-input-number v-model="groupConfig.redPacketLimit" :min="1" />
            </el-form-item>
            <el-form-item>
              <el-button type="primary" @click="handleSave">保存</el-button>
            </el-form-item>
          </el-form>
        </el-tab-pane>
        <el-tab-pane label="红包配置" name="redpacket">
          <el-form :model="redPacketConfig" label-width="200px">
            <el-form-item label="私聊红包金额范围">
              <el-input-number v-model="redPacketConfig.privateMin" :min="0.01" /> -
              <el-input-number v-model="redPacketConfig.privateMax" :min="0.01" />
            </el-form-item>
            <el-form-item label="群聊红包金额范围">
              <el-input-number v-model="redPacketConfig.groupMin" :min="0.01" /> -
              <el-input-number v-model="redPacketConfig.groupMax" :min="0.01" />
            </el-form-item>
            <el-form-item>
              <el-button type="primary" @click="handleSave">保存</el-button>
            </el-form-item>
          </el-form>
        </el-tab-pane>
      </el-tabs>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { ElMessage } from 'element-plus'

const activeTab = ref('emoji')

const emojiConfig = reactive({
  allowCustom: true,
  maxSize: 5,
})

const translateConfig = reactive({
  enabled: true,
  dailyLimit: 100,
})

const groupConfig = reactive({
  allowCreate: true,
  redPacketLimit: 10,
})

const redPacketConfig = reactive({
  privateMin: 0.01,
  privateMax: 200,
  groupMin: 0.01,
  groupMax: 500,
})

const handleSave = () => {
  ElMessage.success('保存成功')
}
</script>

<style scoped lang="scss">
.config-container {
  // 样式
}
</style>

