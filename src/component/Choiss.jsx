import { useContext } from "react";
import styles from "./choiss.module.css";
import { HeaderContext } from "../context/HeaderContext";

function Choiss({ data, editHandler }) {

    const { removeHandler } = useContext(HeaderContext);

    return (
        <div className={styles.chois}>

            <p onClick={editHandler}>
                ویرایش
            </p>

            <p onClick={() => removeHandler(data)}>
                حذف
            </p>

        </div>
    )
}

export default Choiss;