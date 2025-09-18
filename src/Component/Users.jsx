function Users({ user, kona }) {
  return (
    <>
      <h1>
        Hello World <s>{user.name}</s>,,,,,I am <s>{user.age}</s> old
      </h1>
      <h2>{kona.names}</h2>
      <h1>
        <s> i am a independent {kona.type}</s>
      </h1>
    </>
  );
}
export default Users;
