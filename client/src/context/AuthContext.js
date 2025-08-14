// 引入需要的模块
import React, { createContext, useState, useEffect } from "react";
import axios from "axios";

// 设置API基础URL
axios.defaults.baseURL = "http://localhost:5000";

// 创建认证上下文
const AuthContext = createContext();

// 认证提供者组件
export const AuthProvider = ({ children }) => {
  // 认证状态
  const [auth, setAuth] = useState({
    token: localStorage.getItem("token"),
    isAuthenticated: null,
    loading: true,
    user: null,
  });

  // 加载用户信息
  const loadUser = async () => {
    // 如果有token，设置到请求头中
    if (localStorage.token) {
      setAuthToken(localStorage.token);
    }

    try {
      // 请求用户信息
      const res = await axios.get("/api/auth/user");
      setAuth({
        ...auth,
        isAuthenticated: true,
        loading: false,
        user: res.data.user,
      });
    } catch (err) {
      setAuth({
        ...auth,
        isAuthenticated: false,
        loading: false,
      });
    }
  };

  // 设置认证token到请求头
  const setAuthToken = (token) => {
    if (token) {
      axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    } else {
      delete axios.defaults.headers.common["Authorization"];
    }
  };

  // 登录功能
  const login = async (formData) => {
    try {
      // 发送登录请求
      const res = await axios.post("/api/auth/login", formData);

      // 保存token到localStorage
      localStorage.setItem("token", res.data.token);
      setAuthToken(res.data.token);

      // 更新认证状态
      setAuth({
        ...auth,
        token: res.data.token,
        isAuthenticated: true,
        loading: false,
        user: res.data.user,
      });

      return { success: true, msg: res.data.msg };
    } catch (err) {
      // 处理错误
      const msg = err.response?.data?.msg || "登录失败";
      return { success: false, msg };
    }
  };

  // 注册功能
  const register = async (formData) => {
    try {
      // 发送注册请求
      const res = await axios.post("/api/auth/register", formData);

      // 保存token到localStorage
      localStorage.setItem("token", res.data.token);
      setAuthToken(res.data.token);

      // 更新认证状态
      setAuth({
        ...auth,
        token: res.data.token,
        isAuthenticated: true,
        loading: false,
      });

      return { success: true, msg: res.data.msg };
    } catch (err) {
      // 处理错误
      const msg = err.response?.data?.msg || "注册失败";
      return { success: false, msg };
    }
  };

  // 登出功能
  const logout = () => {
    // 移除localStorage中的token
    localStorage.removeItem("token");
    setAuthToken();

    // 更新认证状态
    setAuth({
      token: null,
      isAuthenticated: false,
      loading: false,
      user: null,
    });
  };

  // 组件挂载时加载用户信息
  useEffect(() => {
    if (auth.token) {
      loadUser();
    }
  }, [auth.token]);

  // 提供认证上下文的值
  return (
    <AuthContext.Provider
      value={{
        ...auth,
        login,
        register,
        logout,
        loadUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// 导出认证上下文
export default AuthContext;
