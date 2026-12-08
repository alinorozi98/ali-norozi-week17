
import { useContext} from "react"
import AddContact from "./AddContact"
import ContactList from "./ContactList"
import RemoveContact from "./RemoveContact"
import { v4 } from "uuid"
import styles from "./Header.module.css"
import { ContactInformation } from "../context/ContactContext"
import { HeaderContext } from "../context/HeaderContext";



const convertToEnglish = (value) => {
    return value
        .replace(/[۰-۹]/g, (number) => "۰۱۲۳۴۵۶۷۸۹".indexOf(number))
        .replace(/[٠-٩]/g, (number) => "٠١٢٣٤٥٦٧٨٩".indexOf(number))
}

const isValidEmail = (email) => {
    const cleanEmail = email.trim()
    const atPosition = cleanEmail.indexOf("@")
    const dotPosition = cleanEmail.lastIndexOf(".")

    return (
        atPosition > 0 &&
        atPosition === cleanEmail.lastIndexOf("@") &&
        dotPosition > atPosition + 1 &&
        dotPosition < cleanEmail.length - 2 &&
        !cleanEmail.includes(" ")
    )
}

const isValidPhone = (phone) => {
    const englishPhone = convertToEnglish(phone.trim())
    const onlyNumbers = englishPhone.split("").every(number => "0123456789".includes(number))
    return englishPhone.length === 11 && englishPhone.startsWith("09") && onlyNumbers
}

function Header() {
    const {
        emptyContact,contact,setContact,contacts , 
        setAlertName,setAlertEmail,
        setAlertPhone,add,setAdd,
        editId,setEditId,showEditModal,setShowEditModal,
        showAddModal,setShowAddModal,showSingleDeleteModal,setShowSingleDeleteModal,
        singleDeleteId,setSingleDeleteId,remove,setRemove,
        deleteMessage,setDeleteMessage,search,setSearch,
        addContact,updateContact,deleteContact}= useContext(ContactInformation)

const serchHandler = (event) => {
    setSearch(event.target.value)
}

const serchValue = search.toLowerCase().trim()


const searchContacts = contacts.filter((item) => {
    const itemName = (item.name ?? "").toLowerCase()
    const itemEmail = (item.email ?? "").toLowerCase()

    return itemName.includes(serchValue) || itemEmail.includes(serchValue)
})

const addHandler = () => {
    setRemove(false)
    setContact(emptyContact)
    setEditId(null)
    setAlertName("")
    setAlertEmail("")
    setAlertPhone("")
    setAdd(add => !add)
}

const editHandler = (selectedContact) => {
    setRemove(false)
    setContact({ ...selectedContact })
    setEditId(selectedContact.id)
    setAlertName("")
    setAlertEmail("")
    setAlertPhone("")
    setAdd(true)
}

const cancelHandler = () => {
    setAdd(false)
    setShowEditModal(false)
    setShowAddModal(false)
    setContact(emptyContact)
    setEditId(null)
    setAlertName("")
    setAlertEmail("")
    setAlertPhone("")
}

const deleteAllHandler = () => {
    setRemove(true)
    setDeleteMessage("")
}

const closeDeleteModeHandler = () => {
    setRemove(false)
}

const showHandler = (event) => {
    const { name, value } = event.target

    setContact(contact => ({
        ...contact,
        [name]: value,
    }))

    if (name === "name") {
        if (value.trim() === "") {
            setAlertName("لطفا نام مخاطب را وارد کنید.")
        } else if (value.trim().length < 7) {
            setAlertName("لطفا حداقل 7 کاراکتر وارد کنید.")
        } else {
            setAlertName("")
        }
    }

    if (name === "email") {
        if (value.trim() === "") {
            setAlertEmail("لطفا ایمیل مخاطب را وارد کنید.")
        } else if (!isValidEmail(value)) {
            setAlertEmail("یک ایمیل معتبر وارد کنید.")
        } else {
            setAlertEmail("")
        }
    }

    if (name === "phone") {
        if (!isValidPhone(value)) {
            setAlertPhone("شماره معتبر وارد کنید.")
        } else {
            setAlertPhone("")
        }
    }
}

const phoneNumber = convertToEnglish(contact.phone)

const nameIsValid = contact.name.trim().length >= 7
const emailIsValid = isValidEmail(contact.email)
const workIsValid = contact.work.trim() !== ""
const phoneIsValid = isValidPhone(contact.phone)

const isFormValid = nameIsValid && emailIsValid && workIsValid && phoneIsValid

const addedHandler = () => {
    if (!isFormValid) {
        return
    }

    if (editId) {
        setShowEditModal(true)
    } else {
        setShowAddModal(true)
    }
}

const confirmAddHandler = async () => {
    const newContact = {
        ...contact,
        phone: phoneNumber,
        id: v4(),
    };

    const result = await addContact(newContact);

    if (result) {
        setDeleteMessage("1 مخاطب اضافه شد");
        setShowAddModal(false);
        cancelHandler();
    }
};

const cancelAddModalHandler = () => {
    setShowAddModal(false)
}



const confirmEditHandler = async () => {
    const updatedContact = {
        ...contact,
        phone: phoneNumber,
    };

    const result = await updateContact(editId, updatedContact);

    if (result) {
        setDeleteMessage("مخاطب ویرایش شد");
        setShowEditModal(false);
        cancelHandler();
    }
};


const removeHandler = (id) => {
    setSingleDeleteId(id)
    setShowSingleDeleteModal(true)
}

const cancelSingleDeleteHandler = () => {
    setShowSingleDeleteModal(false)
    setSingleDeleteId(null)
}

const confirmSingleDeleteHandler = async () => {

    const result = await deleteContact(singleDeleteId);

    if (result) {
        setShowSingleDeleteModal(false);
        setSingleDeleteId(null);
        setDeleteMessage("1 مخاطب حذف شد");
    }
};


if (add) {
    return (
        <HeaderContext.Provider value={{ cancelHandler,addedHandler,showHandler,isFormValid }}>
        <>
            <AddContact/>

            {showEditModal && (
                <div className={styles.modalBox}>
                    <div className={styles.modal}>
                        <p>شما در حال ویرایش اطلاعات مخاطب هستید!</p>
                        <p>آیا مطمئن هستید؟</p>

                        <div className={styles.modalButtons}>
                            <button
                                className={styles.cancelButton}
                                onClick={() => setShowEditModal(false)}
                            >
                                انصراف
                            </button>

                            <button
                                className={styles.editButton}
                                onClick={confirmEditHandler}
                            >
                                ویرایش
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {showAddModal && (
                <div className={styles.modalBox}>
                    <div className={styles.modal}>
                        <p>شما در حال افزودن مخاطب جدید هستید!</p>
                        <p>آیا مطمئن هستید؟</p>

                        <div className={styles.modalButtons}>
                            <button
                                className={styles.cancelButton}
                                onClick={cancelAddModalHandler}
                            >
                                انصراف
                            </button>

                            <button
                                className={styles.editButton}
                                onClick={confirmAddHandler}
                            >
                                افزودن
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
        </HeaderContext.Provider>
    )
}

else if (remove) {
    return (
        <HeaderContext.Provider value={{ addHandler,serchHandler,searchContacts,closeDeleteModeHandler }}>
        <RemoveContact/>
        </HeaderContext.Provider>
    )
}

return (
    <HeaderContext.Provider value={{ removeHandler,searchContacts ,editHandler}}>
    <>
        {deleteMessage && (
            <div className={styles.message}>
                {deleteMessage}
            </div>
        )}

        {showSingleDeleteModal && (
            <div className={styles.modalBox}>
                <div className={styles.modal}>
                    <p>شما در حال حذف یکی از مخاطبین هستید!</p>
                    <p>آیا مطمئن هستید؟</p>

                    <div className={styles.modalButtons}>
                        <button
                            className={styles.cancelButton}
                            onClick={cancelSingleDeleteHandler}
                        >
                            انصراف
                        </button>

                        <button
                            className={styles.deleteButton}
                            onClick={confirmSingleDeleteHandler}
                        >
                            حذف
                        </button>
                    </div>
                </div>
            </div>
        )}

        <div className={styles.headers}>
            <label htmlFor="serch">جستجو در مخاطبین : </label>

            <input
                type="text"
                id="serch"
                onChange={serchHandler}
                value={search}
            />

            <span
                onClick={deleteAllHandler}
                title="انتخاب چند مخاطب برای حذف"
            >
                ✔️
            </span>

            <span
                onClick={addHandler}
                title="افزودن مخاطب"
            >
                ➕
            </span>
        </div>

        <ContactList/>
    </>
    </HeaderContext.Provider>
)

}

export default Header
