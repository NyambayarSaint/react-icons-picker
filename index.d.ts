import * as React from 'react'

/**
 * Props for the {@link IconPicker} component.
 *
 * Only `value` and `onChange` are required. Every `*Style` prop accepts a
 * `React.CSSProperties` object that is merged over (and overrides) the
 * component's built-in default styling — no CSS loader required.
 */
export interface IconPickerProps {
    /** The name of the currently displayed react-icons icon, e.g. `"FaUsers"`. */
    value: string
    /** Fired with the selected icon name when the user picks a new icon. */
    onChange: (value: string) => void
    /** Icon rendered when `value` is empty/undefined. Default: `"FaUser"`. */
    defaultIcon?: string
    /** Content shown in the modal before/when a search yields no results. */
    modalEmptyContent?: React.ReactNode
    /** Placeholder text for the search input. */
    searchInputPlaceholder?: string
    /** Styles for the picker button. */
    pickButtonStyle?: React.CSSProperties
    /** Styles applied to the picker button while focused. */
    pickButtonFocusStyle?: React.CSSProperties
    /** Styles for the modal's background fade overlay. */
    modalFadeStyle?: React.CSSProperties
    /** Styles for the modal's centered wrapper. */
    modalWrapperStyle?: React.CSSProperties
    /** Styles for the search bar wrapper. */
    searchBarStyle?: React.CSSProperties
    /** Styles for the search input. */
    searchInputStyle?: React.CSSProperties
    /** Styles applied to the search input while focused. */
    searchInputFocusStyle?: React.CSSProperties
    /** Styles for the modal content wrapper. */
    modalContentWrapperStyle?: React.CSSProperties
    /** Styles for the wrapper around the icon results grid. */
    modalIconsWrapperStyle?: React.CSSProperties
    /** Styles for each icon cell in the results grid. */
    modalIconsStyle?: React.CSSProperties
    /** Styles for each icon's name label. */
    modalIconNameStyle?: React.CSSProperties
    /** Styles applied to an icon cell on hover. */
    modalIconsHoverStyle?: React.CSSProperties
    /** Styles for the empty-results wrapper. */
    modalEmptyWrapperStyle?: React.CSSProperties
}

/**
 * Props for the {@link IconPickerItem} component. Extra props (e.g. `title`,
 * `className`) are forwarded to the underlying react-icons element.
 */
export interface IconPickerItemProps {
    /** The name of the icon to render, e.g. `"FaUsers"`. */
    value: string
    /** Icon rendered when `value` is empty/undefined. Default: `"FaUser"`. */
    defaultIcon?: string
    /** Icon size in pixels. Default: `24`. */
    size?: number
    /** Icon color. Default: `"#000"`. */
    color?: string
    [key: string]: unknown
}

/** Renders a single react-icons icon by its string name. */
export const IconPickerItem: React.FC<IconPickerItemProps>

/** An icon picker for react-icons icons, with a searchable modal. */
declare const IconPicker: React.FC<IconPickerProps>
export default IconPicker
