import React, { useEffect, useState } from "react";
import { Card, Row, Col, Spin } from "antd";
import {
  HeartOutlined,
  EditOutlined,
  DeleteOutlined,
  MailOutlined,
  PhoneOutlined,
  GlobalOutlined,
  
} from "@ant-design/icons";
import "antd/dist/reset.css";

const { Meta } = Card;

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching users:", err);
        setLoading(false);
      });
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h1 style={{ textAlign: "center", marginBottom: 20 }}>User Directory</h1>
      
      {loading ? (
        <div style={{ textAlign: "center", marginTop: 50 }}>
          <Spin size="large" tip="Loading users..." />
        </div>
      ) : (
        <Row gutter={[16, 16]}>
          {users.map((user) => (
            <Col xs={24} sm={12} md={8} lg={6} key={user.id}>
              <Card
                style={{ borderRadius: "10px" }}
                cover={
                  <img
                    alt={user.name}
                    src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(
            user.name + user.id)}`}
                    style={{ height: 260, objectFit: "cover" }}
                  />
                }
                actions={[
                  <HeartOutlined key="like" style={{color:"red"}}/>,
                  <EditOutlined key="edit" />,
                  <DeleteOutlined key="delete" />,
                ]}
              >
                <Meta
                  title={user.name}
                  description={
                    <div style={{ fontSize: "14px" }}>
                      <p>
                        <MailOutlined style={{ marginRight: 8 }} />
                        {user.email}
                      </p>
                      <p>
                        <PhoneOutlined style={{ marginRight: 8 }} />
                        {user.phone}
                      </p>
                      <p>
                        <GlobalOutlined style={{ marginRight: 8 }} />
                        <a href={`http://${user.website}`} target="_blank" rel="noreferrer">
                          {user.website}
                        </a>
                      </p>
                      
                    </div>
                  }
                />
              </Card>
            </Col>
          ))}
        </Row>
      )}
    </div>
  );
}

export default App;