import React from "react";

const column = ({
    alignVertically = 'center',
    alignHorizontal = 'center',
    styles,
    className,
    children
}: any) => (
    <div style={{
        display: 'flex',
        flexDirection: 'column',
        position:'relative',
        alignItems: alignHorizontal,
        justifyContent: alignVertically,
        ...styles
    }} className={className}>
        {children}
    </div>
)

export default column