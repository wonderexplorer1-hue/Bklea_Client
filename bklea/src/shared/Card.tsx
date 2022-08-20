import styles from './styles.module.scss'

const card = ({ onClick=null, data, children }:any) => {
    return (
        <div id={styles.card} onClick={onClick}>
            {children}
        </div>
    )
}

export default card