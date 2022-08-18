import React from "react";
import styles from './styles.module.scss'

const line = ({ className, style } : any) => (
    <hr id={styles.line} className={className} style={style}></hr>
)

export default line