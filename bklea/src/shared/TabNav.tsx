import React, { useState } from "react";
import { Button, Line, Column, Row } from ".";

type Action = {
    text: string,
    callback: Function
}
/**
 * @param onSubmit passes the search value as a param
 * @param onFilter passes the search value as a param
 */
const TabNav = ({ 
    actions = [], 
    showSearch,
    searchPlaceholder, 
    showFilter, 
    onSubmit, 
    onFilter,
    filterOptions=[]
}: any) => {
    const [search, onSearch] = useState('')
    const [filter, onSelect] = useState('')
    const [btnId, setBtnId] = useState(0)

    return (
        <Column styles={{ marginTop: '1em'}}>
            <Row 
                alignHorizontal="start" 
                alignVertically="end" 
                styles={{ width: '100%' }}
            >
                {actions.map(({ text, callback}: Action, index: number) => (
                    <Button 
                        key={index}
                        text={text} 
                        onClick={() => {
                            callback()
                            setBtnId(index)
                        }}
                        showBorder 
                        styles={{ 
                            whiteSpace: 'nowrap', 
                            backgroundColor: 'white',
                            borderRadius: 0,
                            marginRight: 2,
                            border: btnId === index ? '2px groove grey': '1px solid grey',
                        }}
                    />
                ))}
                </Row>
                <Line style={{ marginTop: 0, padding: 0, border: '.5px solid black' }} />
        </Column>
    )
}

export default TabNav