const express = require("express")
const TravelService = require("../services/travelServices")
const createStreamResponse = require("../utils/streamUtils")

const router = express.Router()
const travelService = new TravelService()

//创建路由
router.post("/recommend", async (req, res) => {
  const { city, budget, days } = req.body || {} //获取请求体参数
  //参数校验
  if (!city || !budget || !days) {
    return res.status(400).json({
      success: false,
      eeror: "缺少必要参数,请提供city、budget和days",
    })
  }

  const result = await travelService.recommend(city, budget, days)
  return res.json(result)
})

router.post("/chat", async (req, res) => {
  const { message } = req.body
  if (!message) {
    return res.status(400).json({
      success: false,
      error: "缺少必要的参数：message",
    })
  }
  //对SSE流式接口返回进行处理
  const stream = createStreamResponse(res)

  //调用大模型获取流式响应式
  const result = await travelService.chat(message, (chunk) => {
    stream.send({ type: "chunk", content: chunk })
  })
  //回答完毕
  stream.send({ type: "complete", data: result })
  //关闭
  stream.end()
})

module.exports = router
