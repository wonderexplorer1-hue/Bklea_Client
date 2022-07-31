import React from "react";
import { Column } from ".";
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

const selectInput = ({
    label,
    labelId,
    placeholder,
    hideLabel=false,
    options=[],
    value,
    isDisabled,
    labelStyles,
    onChange,
    className,
    styles
}: any) => (
    <Column alignHorizontal="start" styles={{ ...styles}} className={className}>
        {!hideLabel ?
        <label
            htmlFor={labelId} 
            style={{ 
                ...labelStyles 
            }}
        >{label}</label> : null}
        <select 
            id={labelId}
            name={labelId}
            placeholder={placeholder}
            disabled={isDisabled}
            onChange={onChange}
            value={value}
            style={{
                width: '100%',
            }}
        >
            {options.map((option:SelectInputOption) => (
                <option value={option.value} selected={option.selected} disabled={option.disabled}>
                    {option.name}
                </option>
            ))}
        </select>
    </Column>
)

export default selectInput