import React from "react";

const row = ({
    alignVertically = 'center',
    alignHorizontal = 'center',
    styles,
    className,
    id,
    children
}: any) => (
    <div
        style={{
            display: 'flex',
            flexDirection: 'row',
            alignItems: alignVertically,
            position:'relative',
            justifyContent: alignHorizontal,
            ...styles
        }} className={className} id={id}
    >
        {children}
    </div>
)

export default row