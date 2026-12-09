//* ================================
//*   Props Concept
//* ================================
//? React mein Props (Properties) ka use ek component se doosre component mein data bhejne ke liye hota hai.

//? Props help us pass data from a Parent Component to a Child Component.

export default function Child(props) {
  return (
    <>
      <h2>This is a Child Component</h2>
      <h2>Name:{props.name}</h2>
      <h2>Array:{props.arr.join(", ")}</h2>

      <table border={1} cellPadding={10} cellSpacing={0}>
        <thead>
          <tr>
            <th>Id</th>
            <th>Name</th>
            <th>Designation</th>
            <th>City</th>
          </tr>
        </thead>

        <tbody>
          {props.data.map((item, index) => {
            return (
              <tr key={index}>
                <td>{item.id}</td>
                <td>{item.name}</td>
                <td>{item.dsg}</td>
                <td>{item.city}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </>
  );
}
