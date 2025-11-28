import React from "react";
import { Card, Tag } from "antd";

const UserCard = ({ user }) => {
  if (!user.active) return null; 

  return (
    <Card
      style={{ width: 300, margin: 16 }}
      cover={<img alt={user.name} src={user.img} />}
    >
      <h2>{user.name}</h2>
      <p>Возраст: {user.age}</p>
      <p>Город: {user.city}</p>

      {user.active && <Tag color="green">Active</Tag>}
    </Card>
  );
};

export default UserCard;
