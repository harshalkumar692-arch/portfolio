import Dropdown from 'react-bootstrap/Dropdown';

function BasicExample() {
  return (
    <Dropdown className='custom_dropdown'>
      <Dropdown.Toggle variant="secondary" id="dropdown-basic" >
        Connect
      </Dropdown.Toggle>

      <Dropdown.Menu>
        <Dropdown.Item href="#/action-1">LinkedIn</Dropdown.Item>
        <Dropdown.Item href="#/action-2">GitHub</Dropdown.Item>
        <Dropdown.Item href="#/action-3">Email</Dropdown.Item>
      </Dropdown.Menu>
    </Dropdown>
  );
}

export default BasicExample;