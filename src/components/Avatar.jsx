function getImageUrl(p) {
  return "https://i.imgur.com/" + p.imageId + ".jpg";
}

const Avatar = ({ person, size = 80 }) => {
  return (
    <>
      <img
        className="avatar"
        src={getImageUrl(person)}
        alt={person.name}
        width={size}
        height={size}
      />
      <ul style={{ textAlign: "left", listStyle: "none" }}>
        <li>{person.name}</li>
        <li>{person.role}</li>
      </ul>
    </>
  );
};

export default Avatar;
