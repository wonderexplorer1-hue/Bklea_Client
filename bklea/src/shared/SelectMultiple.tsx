import React, { useState } from "react";
import styles from './styles.module.scss'
import { Column, Row } from ".";
import { SelectInputOption } from "../lib/types";

/**
 * @param label Text that will be showed to the user to describe the expected input
 * @param labelId non-spaced camelcased text that represent the id of the input
 * @param type the type of input, for example password or text type. CSS input types are the accepted values
 * @param placeholder placeholder text for input (an example of value expected)
 * @param hideLabel show or hide label, label is not required when this is true
 * @param value the value of the input (most likely the input of the user)
 * @param isDisabled whether the user can enter a value or not
 * @param options object of keys value and name
 */

const selectMulti = ({
    label,
    labelId,
    hideLabel=false,
    options=[],
    values=[],
    isDisabled,
    remove,
    labelStyles,
    onSelect,
    className,
    // styles
}: any) => {
    const [isShowOpt, showOpt] = useState<boolean>(false)
    const [isSelecting, setSelecting] = useState<boolean>(false)
    return (
        <Column 
            alignHorizontal="start"
            styles={{ width: "100%"}}
            className={className}
        >
            {!hideLabel ?
            <label
                htmlFor={labelId} 
                style={{ 
                    ...labelStyles 
                }}
            >{label}</label> : null}

            <div 
                id={styles.selectMultiWrapper}
                // onPointerEnter={() => setSelecting(true)}
                onPointerUp={() => showOpt(true)}
                onPointerLeave={() => !isSelecting? showOpt(false) : null}
            >
                {values.map((val: SelectInputOption) => (
                    <Row 
                        styles={{ 
                            width: 'auto', 
                            height: '100%', 
                            border: '1px solid black',
                            margin: '0 .3em',
                            fontSize: '1.3em'
                        }}
                    >
                        <p>{val.name}</p>
                        <div className={styles.close} onClick={() => remove(val)}>
                            <p>x</p>
                        </div>
                    </Row>
                ))}
            </div>

            {isShowOpt ? (
                <div 
                    onPointerEnter={() => setSelecting(true)}
                    onPointerLeave={() => setSelecting(false)}
                >
                <Column 
                    alignHorizontal="flex-start"
                     
                    styles={{ 
                        backgroundColor: 'white',
                        border: '1px solid black',
                        boxShadow: '0 3px 16px -3px rgba(0,0,0,0.2)',
                        zIndex: 3,
                        position: 'absolute',
                        padding: "1em",
                        top: '100%', width: '100%' 
                    }}
                >
                    {options.map((option:SelectInputOption) => {
                        const check = values.some((el:SelectInputOption) => el.value === option.value)

                        return (
                            <div 
                                id={styles.selectMultiOpts}
                                style={{ backgroundColor: check ? 'green' : ''}}
                                onClick={() => {
                                    if (!check) {
                                        onSelect({ ...option, selected: true })
                                    } else {
                                        remove({ ...option, selected: false })
                                    }
                                }}
                            >
                                {option.name}
                            </div>
                        )}                      
                    )}
                </Column>
                </div>
            ) : null}
        </Column>
    )
}

export default selectMulti