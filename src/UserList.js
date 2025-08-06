import { useEffect, useState } from 'react';
import Table from 'react-bootstrap/Table';

function UserList() {
    const [listOfUSer, setListOfUSer] = useState([]);
    useEffect(() => {
        function fetchData() {
            fetch("https://jsonplaceholder.typicode.com/users")
            .then(res => res.json())
            .then(res => {
                console.log('ressssss', res);
                setListOfUSer(res)})
            .catch(err => console.log(err));
        }

   fetchData();
    }, [])
  return (
    <Table striped bordered hover>
      <thead>
        <tr>
          <th>#</th>
          <th>Name</th>
          <th>Username</th>
          <th>Company</th>
        </tr>
      </thead>
      <tbody>
        {(listOfUSer || []).map((user, index) => (
            <tr>
          <td>{index + 1}</td>
          <td>{user.name}</td>
          <td>{user.username}</td>
          <td>{user.company.name}</td>
        </tr>
        ))}
        
      </tbody>
    </Table>
  );
}

export default UserList;