function Sidebar({ menus }) {
  return (
    <div
      style={{
        width: "220px",
        height: "100vh",
        backgroundColor: "#1e293b",
        color: "white",
        padding: "20px",
      }}
    >
      <h2>Menu</h2>

      <ul
        style={{
          listStyle: "none",
          padding: 0,
        }}
      >
        {menus.map((menu, index) => (
          <li
            key={index}
            style={{
              padding: "10px",
              cursor: "pointer",
            }}
          >
            {menu}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Sidebar;