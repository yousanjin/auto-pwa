<template>
  <div>
    <el-form label-width="80px">
      <el-form-item label="首次归因">
        <el-radio-group v-model="attributionSetting.firstAttribution">
          <el-radio value="initialEvent " size="large">第一次事件</el-radio>
          <el-radio value="eachEvent" size="large">每次事件</el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="屏幕方向">
        <el-radio-group v-model="attributionSetting.attributionModel">
          <el-radio value="firstAdClickAttribution" size="large">最早一次广告点击归因</el-radio>
          <el-radio value="lastAdClickAttribution" size="large">最后一次广告点击归因</el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="归因时效">
        <el-input v-model="attributionSetting.hour" placeholder="请输入小时" />
      </el-form-item>
    </el-form>
  </div>
</template>

<script setup lang="ts">
import { reactive } from "vue";

const attributionSetting = reactive({
  firstAttribution: "initialEvent",
  attributionModel: "lastAdClickAttribution",
  hour: ""
});
</script>

<style scoped lang="scss"></style>
