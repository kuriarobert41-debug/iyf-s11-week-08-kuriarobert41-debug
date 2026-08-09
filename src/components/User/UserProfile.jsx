import Card from "../shared/Card";
import Button from "../shared/Button";

function UserProfile({ user, onEdit }) {
  return (
    <Card>
      <h2>{user.name}</h2>
      <p>@{user.username}</p>
      <p>{user.email}</p>

      <Button onClick={onEdit}>
        Edit Profile
      </Button>
    </Card>
  );
}

export default UserProfile;
