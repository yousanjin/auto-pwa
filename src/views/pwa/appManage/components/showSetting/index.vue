<template>
  <div>
    <el-form label-width="80px">
      <el-form-item label="背景颜色">
        <el-color-picker v-model="showSetting.backgroundColor" />
      </el-form-item>
      <el-form-item label="主题颜色">
        <el-color-picker v-model="showSetting.themeColor" />
      </el-form-item>
      <el-form-item label="是否全屏">
        <el-radio-group v-model="showSetting.display">
          <el-radio value="fullscreen" size="large">全屏</el-radio>
          <el-radio value="standalone" size="large">标准</el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="屏幕方向">
        <el-radio-group v-model="showSetting.screenDirection">
          <el-radio value="auto" size="large">自动</el-radio>
          <el-radio value="portrait" size="large">竖屏</el-radio>
          <el-radio value="landscape" size="large">横屏</el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="激活菜单">
        <el-radio-group v-model="showSetting.activeMenu">
          <el-radio value="games" size="large">Games</el-radio>
          <el-radio value="apps" size="large">Apps</el-radio>
          <el-radio value="movies" size="large">Movies&TV</el-radio>
          <el-radio value="books" size="large">Books</el-radio>
          <el-radio value="kids" size="large">Kids</el-radio>
        </el-radio-group>
      </el-form-item>
    </el-form>
  </div>
</template>

<script setup lang="ts">
import { reactive } from "vue";

const showSetting = reactive({
  backgroundColor: "#000",
  themeColor: "#fff",
  display: "fullscreen",
  screenDirection: "landscape",
  activeMenu: "games"
});
</script>

<style scoped lang="scss"></style>
