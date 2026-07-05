const express = require("express")
const userRouter = require("./routes/travel")
const dotenv = require("dotenv/config")
const cors = require("cors")

const app = express()

//指定端口
const PORT = process.env.PORT

//跨域解决
app.use(cors())

//创建中间件
//处理body数据，json请求和表单请求
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.use("/api/travel", userRouter)

//启动服务
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`)
})
