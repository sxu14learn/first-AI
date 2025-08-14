// 引入mssql模块
const sql = require("mssql");

// 数据库配置
const config = {
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  server: process.env.DB_SERVER,
  database: process.env.DB_NAME,
  options: {
    encrypt: false, // 根据你的SQL Server配置调整
    trustServerCertificate: true, // 信任服务器证书
    enableArithAbort: true,
  },
};

// 创建连接池
const poolPromise = new sql.ConnectionPool(config)
  .connect()
  .then((pool) => {
    console.log("✅ 成功连接到SQL Server数据库");
    return pool;
  })
  .catch((err) => {
    console.error("❌ 数据库连接失败:", err);
    console.error("请检查以下配置:");
    console.error("- 服务器地址:", process.env.DB_SERVER);
    console.error("- 用户名:", process.env.DB_USER);
    console.error("- 数据库名:", process.env.DB_NAME);
    // 不要退出程序，让应用继续运行但标记数据库连接失败
    return null;
  });

// 导出sql对象和连接池
module.exports = {
  sql,
  poolPromise,
};
