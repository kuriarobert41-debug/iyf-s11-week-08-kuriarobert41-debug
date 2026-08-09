import Card from "../shared/Card";

function UserCard({ user }) {
  return (
    <Card>
      <h3>{user.name}</h3>
      <p>@{user.username}</p>
      <p>{user.email}</p>
    </Card>
  );
}

export default UserCard;
