import { FC } from "react"
import { ITarea } from "../../../../../types/TypesBacklog/ITarea"
import styles from "./ModalVerTarea.module.css"
import ReactDOM from "react-dom"
type IModalVerTarea = {
    tarea: ITarea,
    setOpenModalVerTarea: (state: boolean) => void
}
export const ModalVerTarea: FC<IModalVerTarea> = ({tarea, setOpenModalVerTarea}) => {
    return ReactDOM.createPortal(
        <div className={styles.containerModalVerTarea}>
            <div className={styles.containerPopUp}>
                <div style={{width:"100%", textAlign:"center", paddingBottom:"1rem", borderBottom:"1px solid white"}}>
                    <h1>{tarea.titulo}</h1>
                </div>
                <div className={styles.description}>
                    <p> {tarea.descripcion}</p>
                </div>
                <div className={styles.info} style={{ display: "flex" }}>
                    <h2>Fecha Limite: <p>{tarea.fechaLimite}</p></h2>
                    <h2>Estado: <p>{tarea.estado}</p></h2>
                </div>
                <div className={styles.containerButtons}>
                    <button onClick={() => setOpenModalVerTarea(false)}>Cerrar</button>
                </div>
            </div>
        </div>,
        document.getElementById("modal-root")!
    )
}
