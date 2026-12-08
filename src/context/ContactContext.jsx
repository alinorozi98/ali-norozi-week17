
import { createContext, useEffect, useState } from "react";

export const ContactInformation = createContext();

const emptyContact = {
    id: "",
    name: "",
    email: "",
    work: "",
    phone: "",
};

const ContactContext = ({ children }) => {

    const [contact, setContact] = useState(emptyContact);

    const [contacts, setContacts] = useState(() => {
        const savedContacts = localStorage.getItem("contacts");
        return savedContacts ? JSON.parse(savedContacts) : [];
    });

    const [alertName, setAlertName] = useState("");
    const [alertEmail, setAlertEmail] = useState("");
    const [alertPhone, setAlertPhone] = useState("");

    const [add, setAdd] = useState(false);
    const [editId, setEditId] = useState(null);

    const [showEditModal, setShowEditModal] = useState(false);
    const [showAddModal, setShowAddModal] = useState(false);
    const [showSingleDeleteModal, setShowSingleDeleteModal] = useState(false);

    const [singleDeleteId, setSingleDeleteId] = useState(null);

    const [remove, setRemove] = useState(false);
    const [deleteMessage, setDeleteMessage] = useState("");
    const [search, setSearch] = useState("");

    useEffect(() => {
        localStorage.setItem("contacts", JSON.stringify(contacts));
    }, [contacts]);

    return (
        <ContactInformation.Provider
            value={{
                emptyContact,contact,setContact,contacts,setContacts,
                alertName,setAlertName,alertEmail,setAlertEmail,
                alertPhone,setAlertPhone,add,setAdd,
                editId,setEditId,showEditModal,setShowEditModal,
                showAddModal,setShowAddModal,showSingleDeleteModal,setShowSingleDeleteModal,
                singleDeleteId,setSingleDeleteId,remove,setRemove,
                deleteMessage,setDeleteMessage,search,setSearch,
            }}
        >
            {children}
        </ContactInformation.Provider>
    );
};

export default ContactContext;
