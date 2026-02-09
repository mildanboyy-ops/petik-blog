import { useState } from "react";
import { InputGroup, InputGroupText, Input } from "reactstrap";
import { FaSearch } from "react-icons/fa";

const Search = ({ totalPost, onSearchChange }) => {
  const [search, setSearch] = useState("keyword");

  const handleChangeSearch = (e) => {
    const keyword = e.target.value.toLowerCase();
    setSearch(keyword);

    onSearchChange(keyword);
  };
  return (
    <div>
    <InputGroup>
    <InputGroupText>
      <FaSearch size={ 18 } className="me-2"/>
    </InputGroupText>
    <Input
    type="text"
    onChange={handleChangeSearch} 
    placeholder="Cari Artikel" 
    />
    </InputGroup>
      <br />
      <small>
        Ditemukan <b>{totalPost}</b> data dengan pencarian kata <b>{search}</b>
      </small>
      <hr />
    </div>
  );
};

export default Search;