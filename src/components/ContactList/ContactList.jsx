import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye } from "@fortawesome/free-solid-svg-icons";
import { faTrash } from "@fortawesome/free-solid-svg-icons";
import { faPenToSquare } from "@fortawesome/free-solid-svg-icons";
import { faCircleUser } from "@fortawesome/free-solid-svg-icons";
import "./ContactList.css";

import { useContext, useState } from "react";
import { ContactsContext } from "..";
import ContactEdit from "../ContactEdit/ContactEdit";

const ContactList = ({ contactsList }) => {
  const { setContactsList } = useContext(ContactsContext);
  // edit
  const [editIconShow, setEditIconShow] = useState(false);
  const [editContact, setEditContact] = useState(null);

  const handleEditIconClick = (contactsList) => {
    console.log(contactsList, "contactsListcontactsList");
    setEditIconShow(true);
    setEditContact(contactsList);
  };

  const handleDelete = (id) => {
    const updatedList = contactsList.filter((item) => item.id !== id);
    setContactsList(updatedList);
  };
  console.log("contactsListcontactsListcontactsList", contactsList);
  return (
    <div>
      <div className="contact-list-main">
        {contactsList.map((lis) => (
          <div className="contact-card" key={lis.id}>
            <div className="contact-id">
              <span className="contact-id">{lis.id}</span>
            </div>
            {console.log("ASdfasdfasdfoooo", lis)}
            <div className="contact-info">
              <div>
                <FontAwesomeIcon icon={faCircleUser} className="user-icon" />
              </div>
              <div>
                <p className="name">{lis.name}</p>
                <p className="name">{lis.email}</p>

                <p className="mobile">{lis.mobile}</p>
                <p>{lis.address}</p>
              </div>
            </div>

            <div className="contact-actions">
              <div>
                <FontAwesomeIcon icon={faEye} className="icon view" />
              </div>
              <div>
                <FontAwesomeIcon
                  icon={faTrash}
                  onClick={() => handleDelete(lis.id)}
                  className="icon delete"
                />
              </div>
              <div>
                <FontAwesomeIcon
                  icon={faPenToSquare}
                   onClick={() => handleEditIconClick(lis)}
                  className="icon edit"
                />

                {/* {editIconShow && <ContactEdit   />} */}
                {editIconShow && (
                  <ContactEdit
                    contact={editContact}
                    setEditIconShow={setEditIconShow}
                  />
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ContactList;


 