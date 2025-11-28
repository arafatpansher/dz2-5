import React from "react";
import UserCard from "./UserCard";

const UserList = () => {
  const users = [
    {
      name: "Иван Иванов",
      age: 25,
      city: "Москва",
      active: true,
      img: "https://i.pravatar.cc/300?img=1",
    },
    {
      name: "Анна Соколова",
      age: 19,
      city: "Санкт-Петербург",
      active: false,
      img: "https://i.pravatar.cc/300?img=2",
    },
    {
      name: "Кирилл Петров",
      age: 22,
      city: "Екатеринбург",
      active: true,
      img: "https://avatars.mds.yandex.net/i?id=57c04dc9d2ae42f1f5c55bb52df24ddf46caad4c-4216502-images-thumbs&n=13",
    },
    {
      name: "Мария Лебедева",
      age: 28,
      city: "Новосибирск",
      active: true,
      img: "https://stihi.ru/pics/2025/06/03/5758.jpg",
    },
    {
      name: "Дмитрий Смирнов",
      age: 31,
      city: "Казань",
      active: false,
      img: "https://avatars.mds.yandex.net/i?id=57c04dc9d2ae42f1f5c55bb52df24ddf46caad4c-4216502-images-thumbs&n=13",
    },
    {
      name: "София Орлова",
      age: 20,
      city: "Краснодар",
      active: true,
      img: "https://avatars.mds.yandex.net/get-yapic/45848/KoCKSwVtZ4rEYiHuCU8T3wihBsc-1/orig",
    },
  ];

  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        gap: "20px",
        justifyContent: "center",
        padding: "20px",
      }}
    >
      {users.map((user, index) => (
        <UserCard key={index} user={user} />
      ))}
    </div>
  );
};

export default UserList;
