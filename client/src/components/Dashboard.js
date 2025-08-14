// 引入需要的模块
import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { Container, Row, Col, Button, Card, Alert } from "react-bootstrap";
import AuthContext from "../context/AuthContext";

// 仪表板组件
const Dashboard = () => {
  // 获取认证上下文
  const { user, logout } = useContext(AuthContext);

  // 导航钩子
  const navigate = useNavigate();

  // 登出处理
  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  // 渲染仪表板内容
  return (
    <Container className="py-5">
      <Row className="justify-content-md-center">
        <Col md={8}>
          <Card>
            <Card.Header className="d-flex justify-content-between align-items-center">
              <h4>用户仪表板</h4>
              <Button variant="outline-danger" onClick={handleLogout}>
                退出登录
              </Button>
            </Card.Header>
            <Card.Body>
              <Alert variant="success" className="text-center">
                <h1>🎉 恭喜你完成第一个AI编程项目 🎉</h1>
                <p className="mt-3">
                  <strong>欢迎, {user?.username}!</strong>
                </p>
                <p>您已成功构建了一个完整的用户认证系统，包括：</p>
                <ul className="list-unstyled">
                  <li>✅ 用户注册功能</li>
                  <li>✅ 用户登录功能</li>
                  <li>✅ JWT令牌认证</li>
                  <li>✅ SQL Server数据库</li>
                  <li>✅ React前端界面</li>
                  <li>✅ Bootstrap样式设计</li>
                  <li>✅ Node.js后端服务</li>
                </ul>
                <p className="mt-3">
                  这是一个全栈Web应用程序，展示了现代Web开发的核心概念。
                </p>
              </Alert>

              <Card className="mt-4">
                <Card.Header>用户信息</Card.Header>
                <Card.Body>
                  <p>
                    <strong>用户名:</strong> {user?.username}
                  </p>
                  <p>
                    <strong>邮箱:</strong> {user?.email}
                  </p>
                  <p>
                    <strong>用户ID:</strong> {user?.id}
                  </p>
                </Card.Body>
              </Card>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

// 导出仪表板组件
export default Dashboard;
