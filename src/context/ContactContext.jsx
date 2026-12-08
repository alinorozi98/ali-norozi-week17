
import { createContext, useEffect, useState } from "react";
import api from "../services/api";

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
    const [contacts, setContacts] = useState([]);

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
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");


    useEffect(() => {

        const getContacts = async () => {
            try {
                setLoading(true);

                const response = await api.get("/contacts");

                setContacts(response.data);
                setError("");

            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        };

        getContacts();

    }, []);

    const addContact = async (newContact) => {
        try {
            const response = await api.post("/contacts", newContact);

            setContacts(prev => [...prev, response.data]);

            return true;

        } catch (error) {
            setError(error.message);
            return false;
        }
    };

    const updateContact = async (id, updatedContact) => {
        try {
            const response = await api.patch(
                `/contacts/${id}`,
                updatedContact
            );

            setContacts(prev =>
                prev.map(item =>
                    String(item.id) === String(id)
                        ? response.data
                        : item
                )
            );

            return true;

        } catch (error) {
            setError(error.message);
            return false;
        }
    };

    const deleteContact = async (id) => {
        try {
            await api.delete(`/contacts/${id}`);

            setContacts(prev =>
                prev.filter(item =>
                    String(item.id) !== String(id)
                )
            );

            return true;

        } catch (error) {
            setError(error.message);
            return false;
        }
    };

    return (
        <ContactInformation.Provider
            value={{
                emptyContact,contact,setContact,contacts,setContacts,
                alertName,setAlertName,alertEmail,setAlertEmail,
                alertPhone,setAlertPhone,add,setAdd,editId,setEditId,
                showEditModal,setShowEditModal,showAddModal,setShowAddModal,
                showSingleDeleteModal,setShowSingleDeleteModal,singleDeleteId,setSingleDeleteId,
                remove,setRemove,deleteMessage,setDeleteMessage,
                search,setSearch,loading,error,
                addContact,updateContact,deleteContact,
            }}
        >
            {children}
        </ContactInformation.Provider>
    );
};

export default ContactContext;
