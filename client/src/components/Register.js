// 引入需要的模块
import React, { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  Form,
  Button,
  Container,
  Row,
  Col,
  Alert,
  Card,
} from "react-bootstrap";
import AuthContext from "../context/AuthContext";

// 注册组件
const Register = () => {
  // 表单数据状态
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    password2: "",
  });

  // 错误信息和加载状态
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // 获取认证上下文
  const { register } = useContext(AuthContext);

  // 导航钩子
  const navigate = useNavigate();

  // 解构表单数据
  const { username, email, password, password2 } = formData;

  // 表单输入变化处理
  const onChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // 表单提交处理
  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    // 验证两次密码是否一致
    if (password !== password2) {
      setError("两次输入的密码不一致");
      setLoading(false);
      return;
    }

    // 调用注册功能
    const res = await register({ username, email, password });

    if (res.success) {
      // 注册成功，跳转到仪表板
      navigate("/dashboard");
    } else {
      // 注册失败，显示错误信息
      setError(res.msg);
    }

    setLoading(false);
  };

  // 渲染注册表单
  return (
    <Container className="py-5">
      <Row className="justify-content-md-center">
        <Col xs={12} md={6}>
          <Card>
            <Card.Header className="text-center">
              <h2>用户注册</h2>
            </Card.Header>
            <Card.Body>
              {/* 错误提示 */}
              {error && <Alert variant="danger">{error}</Alert>}

              {/* 注册表单 */}
              <Form onSubmit={onSubmit}>
                {/* 用户名输入 */}
                <Form.Group className="mb-3">
                  <Form.Label>用户名</Form.Label>
                  <Form.Control
                    type="text"
                    name="username"
                    value={username}
                    onChange={onChange}
                    placeholder="请输入用户名"
                    required
                  />
                </Form.Group>

                {/* 邮箱输入 */}
                <Form.Group className="mb-3">
                  <Form.Label>邮箱地址</Form.Label>
                  <Form.Control
                    type="email"
                    name="email"
                    value={email}
                    onChange={onChange}
                    placeholder="请输入邮箱"
                    required
                  />
                </Form.Group>

                {/* 密码输入 */}
                <Form.Group className="mb-3">
                  <Form.Label>密码</Form.Label>
                  <Form.Control
                    type="password"
                    name="password"
                    value={password}
                    onChange={onChange}
                    placeholder="请输入密码"
                    required
                  />
                </Form.Group>

                {/* 确认密码输入 */}
                <Form.Group className="mb-3">
                  <Form.Label>确认密码</Form.Label>
                  <Form.Control
                    type="password"
                    name="password2"
                    value={password2}
                    onChange={onChange}
                    placeholder="请再次输入密码"
                    required
                  />
                </Form.Group>

                {/* 注册按钮 */}
                <Button
                  variant="success"
                  type="submit"
                  className="w-100"
                  disabled={loading}
                >
                  {loading ? "注册中..." : "注册"}
                </Button>
              </Form>

              {/* 登录链接 */}
              <div className="mt-3 text-center">
                已有账户？ <Link to="/login">立即登录</Link>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

// 导出注册组件
export default Register;
