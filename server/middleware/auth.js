// 引入jsonwebtoken模块
const jwt = require("jsonwebtoken");

// 认证中间件函数
const auth = (req, res, next) => {
  // 从请求头获取token
  const token = req.header("Authorization")?.replace("Bearer ", "");

  // 如果没有token，返回401错误
  if (!token) {
    return res.status(401).json({
      success: false,
      msg: "没有token，拒绝访问",
    });
  }

  try {
    // 验证token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // 将解码后的用户信息添加到请求对象中
    req.user = decoded;

    // 继续执行下一个中间件
    next();
  } catch (err) {
    // token无效，返回401错误
    res.status(401).json({
      success: false,
      msg: "Token无效",
    });
  }
};

// 导出认证中间件
module.exports = auth;
