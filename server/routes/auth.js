// 引入需要的模块
const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const auth = require("../middleware/auth");

// 创建路由实例
const router = express.Router();

// 注册接口 POST /api/auth/register
router.post("/register", async (req, res) => {
  // 从请求体获取数据
  const { username, email, password } = req.body;

  try {
    // 检查用户是否已存在
    let user = await User.findByEmail(email);
    if (user) {
      return res.status(400).json({
        success: false,
        msg: "用户已存在",
      });
    }

    // 对密码进行加密
    const salt = await bcrypt.genSalt(10); // 生成盐值
    const hashedPassword = await bcrypt.hash(password, salt); // 哈希密码

    // 创建新用户
    user = await User.create(username, email, hashedPassword);

    // 生成JWT token
    const payload = {
      user: {
        id: user.id,
      },
    };

    // 签名token
    jwt.sign(
      payload,
      process.env.JWT_SECRET,
      { expiresIn: "5 days" }, // token 5天后过期
      (err, token) => {
        if (err) {
          console.error("JWT签名错误:", err);
          return res.status(500).json({
            success: false,
            msg: "令牌生成失败",
          });
        }
        // 返回token
        res.json({
          success: true,
          token,
          msg: "注册成功",
        });
      }
    );
  } catch (err) {
    // 服务器错误
    console.error("注册错误:", err);
    res.status(500).json({
      success: false,
      msg: "注册失败，请稍后重试",
    });
  }
});

// 登录接口 POST /api/auth/login
router.post("/login", async (req, res) => {
  // 从请求体获取数据
  const { email, password } = req.body;

  try {
    // 检查用户是否存在
    let user = await User.findByEmail(email);
    if (!user) {
      return res.status(400).json({
        success: false,
        msg: "邮箱或密码错误",
      });
    }

    // 验证密码
    const isMatch = await bcrypt.compare(password, user.Password);
    if (!isMatch) {
      return res.status(400).json({
        success: false,
        msg: "邮箱或密码错误",
      });
    }

    // 生成JWT token
    const payload = {
      user: {
        id: user.id,
      },
    };

    // 签名token
    jwt.sign(
      payload,
      process.env.JWT_SECRET,
      { expiresIn: "5 days" },
      (err, token) => {
        if (err) {
          console.error("JWT签名错误:", err);
          return res.status(500).json({
            success: false,
            msg: "登录处理失败",
          });
        }
        // 返回token和用户信息
        res.json({
          success: true,
          token,
          user: {
            id: user.id,
            username: user.username,
            email: user.email,
          },
          msg: "登录成功",
        });
      }
    );
  } catch (err) {
    // 服务器错误
    console.error("登录错误:", err);
    res.status(500).json({
      success: false,
      msg: "登录失败，请稍后重试",
    });
  }
});

// 获取用户信息接口 GET /api/auth/user
router.get("/user", auth, async (req, res) => {
  try {
    // 根据用户ID获取用户信息
    const user = await User.findById(req.user.user.id);

    // 返回用户信息
    res.json({
      success: true,
      user,
    });
  } catch (err) {
    // 服务器错误
    console.error(err.message);
    res.status(500).json({
      success: false,
      msg: "服务器错误",
    });
  }
});

// 导出路由
module.exports = router;
