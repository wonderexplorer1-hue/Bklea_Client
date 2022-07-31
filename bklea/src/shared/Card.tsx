import styles from './styles.module.scss'

const card = ({ data, children }:any) => {
    return (
        <div id={styles.card}>
            {children}
        </div>
    )
}

export default card