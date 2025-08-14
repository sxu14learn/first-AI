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

// 登录组件
const Login = () => {
  // 表单数据状态
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  // 错误信息状态
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // 获取认证上下文
  const { login } = useContext(AuthContext);

  // 导航钩子
  const navigate = useNavigate();

  // 解构表单数据
  const { email, password } = formData;

  // 表单输入变化处理
  const onChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // 表单提交处理
  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    // 调用登录功能
    const res = await login({ email, password });

    if (res.success) {
      // 登录成功，跳转到仪表板
      navigate("/dashboard");
    } else {
      // 登录失败，显示错误信息
      setError(res.msg);
    }

    setLoading(false);
  };

  // 渲染登录表单
  return (
    <Container className="py-5">
      <Row className="justify-content-md-center">
        <Col xs={12} md={6}>
          <Card>
            <Card.Header className="text-center">
              <h2>用户登录</h2>
            </Card.Header>
            <Card.Body>
              {/* 错误提示 */}
              {error && <Alert variant="danger">{error}</Alert>}

              {/* 登录表单 */}
              <Form onSubmit={onSubmit}>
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

                {/* 登录按钮 */}
                <Button
                  variant="primary"
                  type="submit"
                  className="w-100"
                  disabled={loading}
                >
                  {loading ? "登录中..." : "登录"}
                </Button>
              </Form>

              {/* 注册链接 */}
              <div className="mt-3 text-center">
                还没有账户？ <Link to="/register">立即注册</Link>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

// 导出登录组件
export default Login;
