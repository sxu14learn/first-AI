// 引入需要的模块
const express = require("express");
const cors = require("cors");
require("dotenv").config(); // 加载环境变量
const User = require("./models/User"); // 用户模型
const authRoutes = require("./routes/auth"); // 认证路由

// 创建Express应用
const app = express();

// 创建Users表（如果不存在）
User.createTable();

// 中间件
app.use(cors()); // 允许跨域
app.use(express.json()); // 解析JSON请求体

// 路由
app.use("/api/auth", authRoutes); // 使用认证路由

// 根路由
app.get("/", (req, res) => {
  res.json({
    msg: "欢迎使用用户认证API",
    version: "1.0.0",
  });
});

// 404处理
app.use("*", (req, res) => {
  res.status(404).json({
    success: false,
    msg: "接口不存在",
  });
});

// 错误处理中间件
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    msg: "服务器内部错误",
  });
});

// 从环境变量获取端口，如果没有则使用5000
const PORT = process.env.PORT || 5000;

// 启动服务器
app.listen(PORT, () => {
  console.log(`🚀 后端服务器运行在端口 ${PORT}`);
  console.log(`📡 访问地址: http://localhost:${PORT}`);
});

// 导出应用（用于测试）
module.exports = app;
