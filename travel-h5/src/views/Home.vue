<script setup>
import { reactive, ref } from "vue"
import { useRouter } from "vue-router"
import { showToast } from "vant"

const router = useRouter()

//旅游规划表单数据
const formData = reactive({
  city: "",
  budget: "",
  days: "",
})
//旅游城市数据逻辑
const showCityPicker = ref(false)

const allCities = [
  "北京",
  "上海",
  "广州",
  "深圳",
  "成都",
  "杭州",
  "西安",
  "重庆",
  "南京",
  "武汉",
  "苏州",
  "长沙",
  "天津",
  "郑州",
  "济南",
  "青岛",
  "大连",
  "沈阳",
  "哈尔滨",
  "长春",
  "福州",
  "厦门",
  "南昌",
  "合肥",
  "昆明",
  "贵阳",
  "南宁",
  "桂林",
  "海口",
  "三亚",
  "丽江",
  "大理",
  "西安",
  "兰州",
  "乌鲁木齐",
  "拉萨",
  "呼和浩特",
  "太原",
  "石家庄",
]
const cityColumns = allCities.map((city) => ({ text: city, value: city }))

const handleCityConfirm = ({ selectedOptions }) => {
  //   console.log("选择的城市:", value)
  formData.city = selectedOptions[0].value
  showCityPicker.value = false
}

//加载状态
//防止用户多次点击
const isloading = ref(false)

//表单提交
const handleSubmit = async () => {
  isloading.value = true
  // 判断目的地
  if (!formData.city) {
    showToast("请选择目的地")
    return
  }
  //判断预算
  if (!formData.budget || formData.budget < 100) {
    showToast("预算不能低于100元")
    return
  }
  //判断天数
  if (!formData.days || formData.days < 1 || formData.days > 30) {
    showToast("天数需在1-30天之内")
    return
  }
  router.push({
    path: "/detail",
    query: {
      city: formData.city,
      budget: formData.budget,
      days: formData.days,
    },
  })
}

//快捷入口
const goPage = (path) => {
  router.push(path)
}

//热门目的地
const popularDestinations = [
  "北京",
  "上海",
  "广州",
  "深圳",
  "成都",
  "杭州",
  "西安",
  "重庆",
]
const selectedCity = (city) => {
  formData.city = city
}
</script>

<template>
  <div class="page-container">
    <div class="page-header">
      <van-nav-bar title="智能旅游助手" />
    </div>
    <div class="page-contain">
      <van-notice-bar
        left-icon="info-o"
        text="基于AI的智能旅游助手，帮你规划行程，推荐景点和美食"
        style="margin-bottom: 16px"
      />
      <!-- 规划行程模块 -->
      <div class="card search-card">
        <div class="section-title">规划你的行程</div>
        <van-field
          is-link
          label="目的地"
          v-model="formData.city"
          placeholder="请选择城市"
          @click="showCityPicker = true"
          readonly
          style="
            background-color: #f7f8fa;
            border-radius: 8px;
            margin-bottom: 12px;
          "
        />
        <van-field
          label="预算（元）"
          placeholder="请输入预算金额"
          type="number"
          v-model="formData.budget"
          style="
            background-color: #f7f8fa;
            border-radius: 8px;
            margin-bottom: 12px;
          "
        />
        <van-field
          label="天数"
          placeholder="请输入天数"
          type="digit"
          v-model="formData.days"
          style="
            background-color: #f7f8fa;
            border-radius: 8px;
            margin-bottom: 12px;
          "
        />
        <van-button
          type="primary"
          size="large"
          round
          :loading="isloading"
          @click="handleSubmit"
          >开始规划</van-button
        >
      </div>

      <!-- 快捷入口模块 -->
      <div class="card quick-actions">
        <div class="section-title">快捷入口</div>
        <van-grid :gutter="12" :column-num="2">
          <van-grid-item
            @click="goPage('/chat')"
            icon="chat-o"
            text="AI 对话"
          />
          <van-grid-item
            @click="goPage('/profile')"
            icon="user-o"
            text="我的"
          />
        </van-grid>
      </div>

      <!-- 热门目的地 -->
      <div class="card popular-destinations">
        <div class="section-title">热门目的地</div>
        <van-grid :gutter="8" :column-num="4">
          <van-grid-item
            v-for="(city, index) in popularDestinations"
            :key="index"
            ><div
              class="city-item"
              @click="selectedCity(city)"
              :class="{ active: formData.city === city }"
            >
              {{ city }}
            </div>
          </van-grid-item>
        </van-grid>
      </div>
    </div>
    <!-- 底部弹出 -->
    <van-popup v-model:show="showCityPicker" position="bottom" round>
      <van-picker
        title="选择目的地"
        :columns="cityColumns"
        @confirm="handleCityConfirm"
        @cancel="showCityPicker = false"
      />
    </van-popup>
  </div>
</template>
<style scoped>
.search-card {
  margin-bottom: 16px;
}
.city-item {
  background-color: #f7f8fa;
  border-radius: 16px;
  padding: 8px 12px;
  font-size: 14px;
  text-align: center;
  color: #666;
  transition: all 0.3s;
}
.city-item.active {
  background-color: #1989fa;
  color: #fff;
}
</style>
