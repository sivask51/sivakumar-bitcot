import React, { useEffect, useState, createContext } from "react";
import "./index.css";
import { fetchContacts } from "../services/fetchContacts";
import SearchContact from "./SearchBar/ SearchContact";
import ContactList from "./ContactList/ContactList";
import AddContactForm from "./ContactForm/AddContactForm";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus } from "@fortawesome/free-solid-svg-icons";
 
export const ContactsContext = createContext();

export const ContactsProvider = ({ children }) => {
  const [formData, setFormData] = useState({
    name: "",
    nameError: "",
    email: "",
    emailError: "",
    mobile: "",
    mobileError: "",
    address: "",
    addressError: "",
  });

  const [contactsList, setContactsList] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const getData = async () => {
      const data = await fetchContacts();
      setContactsList(data);
    };
    getData();
  }, []);

  const handleIconClick = () => {
    setShowForm(true);
  };

  const filteredContacts = contactsList.filter(
    (item) =>
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.mobile.includes(searchTerm),
  );

  return (
    <ContactsContext.Provider
      value={{
        formData,
        setFormData,
        searchTerm,
        setSearchTerm,
        contactsList,
        setContactsList,
        showForm,
        setShowForm,
      }}
    >
      <div className="supporting-main">
        <div className="supporting-style">
          <div className="all-contacts">
            <div style={{ fontSize: "30px" }}>
              All Contacts
              <FontAwesomeIcon icon={faPlus} onClick={handleIconClick} />
            </div>
          </div>

          {showForm && <AddContactForm />}

          <SearchContact />
 
          <ContactList
            contactsList={searchTerm ? filteredContacts : contactsList}
          />
        </div>
      </div>
    </ContactsContext.Provider>
  );
};
