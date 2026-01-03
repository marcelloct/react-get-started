const List = ({ children }) => {
  return (
    <div className="list-container">
      <ul className="list">{children}</ul>
    </div>
  );
};

export default List;
