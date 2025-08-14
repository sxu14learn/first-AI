// 引入数据库连接
const { sql, poolPromise } = require("../config/db");

// 定义User类
class User {
  // 创建用户表（如果不存在）
  static async createTable() {
    try {
      if (!poolPromise) {
        console.error("数据库连接未建立，无法创建表");
        return;
      }

      const pool = await poolPromise;

      // SQL语句：如果Users表不存在则创建
      const query = `
        IF NOT EXISTS (SELECT * FROM sysobjects WHERE name='Users' AND xtype='U')
        CREATE TABLE Users (
          id INT IDENTITY(1,1) PRIMARY KEY,
          username NVARCHAR(50) UNIQUE NOT NULL,
          email NVARCHAR(100) UNIQUE NOT NULL,
          password NVARCHAR(255) NOT NULL,
          created_at DATETIME DEFAULT GETDATE()
        )
      `;

      // 执行SQL语句
      await pool.request().query(query);
      console.log("✅ Users表创建成功或已存在");
    } catch (err) {
      console.error("❌ 创建表时出错:", err);
    }
  }

  // 根据邮箱查找用户
  static async findByEmail(email) {
    try {
      if (!poolPromise) {
        throw new Error("数据库未连接");
      }

      const pool = await poolPromise;

      // SQL查询语句
      const result = await pool
        .request()
        .input("email", sql.NVarChar, email)
        .query("SELECT * FROM Users WHERE email = @email");

      // 返回查询结果（如果有）
      return result.recordset[0];
    } catch (err) {
      console.error("findByEmail 错误:", err);
      throw err;
    }
  }

  // 创建新用户
  static async create(username, email, password) {
    try {
      if (!poolPromise) {
        throw new Error("数据库未连接");
      }

      const pool = await poolPromise;

      // SQL插入语句
      const result = await pool
        .request()
        .input("username", sql.NVarChar, username)
        .input("email", sql.NVarChar, email)
        .input("password", sql.NVarChar, password)
        .query(
          "INSERT INTO Users (username, email, password) OUTPUT INSERTED.id VALUES (@username, @email, @password)"
        );

      // 返回插入结果
      return result.recordset[0];
    } catch (err) {
      console.error("创建用户错误:", err);
      throw err;
    }
  }

  // 根据ID查找用户
  static async findById(id) {
    try {
      if (!poolPromise) {
        throw new Error("数据库未连接");
      }

      const pool = await poolPromise;

      const result = await pool
        .request()
        .input("id", sql.Int, id)
        .query("SELECT id, username, email FROM Users WHERE id = @id");

      return result.recordset[0];
    } catch (err) {
      console.error("findById 错误:", err);
      throw err;
    }
  }
}

// 导出User类
module.exports = User;
