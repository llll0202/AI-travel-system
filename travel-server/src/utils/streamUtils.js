const createStreamResponse = (res) => {
  //设置响应头
  res.setHeader("Content-Type", "text/event-stream")
  //确保客户端每次接受最新的数据
  res.setHeader("Cache-Control", "no-cache")
  //保持http为长链接，TCP不断开
  res.setHeader("Connection", "keep-alive")
  return {
    send: (data) => {
      try {
        //前后端传输不能传js对象，所以转成json
        res.write(`data:${JSON.stringify(data)}\n\n`)
      } catch (error) {
        console.log("流式发送错误", error)
      }
    },
    end: () => {
      try {
        res.write(`event:end\ndata:{"data":true}\n\n`)
        res.end()
      } catch (error) {
        console.log("流式结束失败", error)
      }
    },
    error: (message) => {
      try {
        res.write(`data:${JSON.stringify(message)}\n\n`)
        res.end()
      } catch (error) {
        console.log("流式数据错误", error)
      }
    },
  }
}
module.exports = createStreamResponse
