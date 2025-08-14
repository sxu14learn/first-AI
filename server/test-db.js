require("dotenv").config();
const { poolPromise } = require("./config/db");

async function testConnection() {
  try {
    console.log("测试数据库连接...");
    const pool = await poolPromise;
    if (pool) {
      console.log("✅ 数据库连接成功");

      // 测试查询
      const result = await pool.request().query("SELECT 1 as test");
      console.log("测试查询结果:", result.recordset);
    } else {
      console.log("❌ 数据库连接失败");
    }
  } catch (err) {
    console.error("数据库测试失败:", err);
  }
}

testConnection();
