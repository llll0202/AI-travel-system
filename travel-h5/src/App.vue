<script setup>
import { ref } from "vue"
import { useRoute } from "vue-router"

const route = useRoute()

const active = ref(0)
</script>

<template class="app-container">
  <router-view></router-view>

  <!-- //底部按钮只在主页。聊天。我的页面显示 ，判断有无name-->
  <van-tabbar
    v-if="['Home', 'Chat', 'Profile'].includes(route.name)"
    route
    v-model="active"
  >
    <van-tabbar-item icon="home-o" to="/">首页</van-tabbar-item>
    <van-tabbar-item icon="chat-o" to="/chat">对话</van-tabbar-item>
    <van-tabbar-item icon="user-o" to="/profile">我的</van-tabbar-item>
  </van-tabbar>
</template>
