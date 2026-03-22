import React from "react";
import "./SearchContact.css";
import { useContext, useState } from "react";
import { ContactsContext } from "..";
 
const SearchContact = () => {
  const { searchTerm, setSearchTerm, contactsList } =
    useContext(ContactsContext);
  console.log("searchTerasdfasdfdas", searchTerm);

  return (
    <div>
      <div className="search-box">
        <input
          type="text"
          placeholder="Search contact..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
    </div>
  );
};

export default SearchContact;
