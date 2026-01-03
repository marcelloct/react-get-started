import Avatar from "./Avatar";
import Card from "./Card";
import List from "./List";
import ListItem from "./ListItem";
import DescriptionList from "./DescriptionList";
import { friends } from "../data";
import RecipeList from "./Recipe";

const Profile = () => {
  const listOfFriends = friends.map((friend) => (
    <li key={friend.id}>{friend.name}</li>
  ));
  const filterProfession = friends.filter(
    (friend) => friend.profession === "chemist"
  );
  const chemists = filterProfession.map((person) => (
    <li key={person.id}>{person.name}</li>
  ));
  return (
    <>
      <Card>
        <Avatar
          size={100}
          person={{
            name: "Katsuko Saruhashi",
            imageId: "YfeOqp2",
            role: "Full-Stack Dev",
          }}
        />
      </Card>
      <List>
        <ListItem isPacked={true} name="Space fruit" />
        <ListItem isPacked={true} name="Helmet with a golden leaf" />
        <ListItem isPacked={false} name="Photo of Tam" />
      </List>
      <List>
        <h3>Favorite Drinks</h3>
        <h5>Tea</h5>
        <DescriptionList name="tea" />
        <h5>Coffee</h5>
        <DescriptionList name="coffee" />
      </List>
      <List>
        <h3>Friends</h3>
        {listOfFriends}
        <h5>Chemists Friends</h5>
        {chemists}
      </List>
      <RecipeList />
    </>
  );
};

export default Profile;
