"use client";

import React from 'react';
import styles from './Button.module.css';

type CommonProps = {
    variant?: 'primary' | 'secondary' | 'tonal' | 'outlined' | 'text';
    children: React.ReactNode;
    className?: string;
};

type ButtonAsButton = CommonProps &
    React.ButtonHTMLAttributes<HTMLButtonElement> & {
        href?: undefined;
    };

type ButtonAsLink = CommonProps &
    React.AnchorHTMLAttributes<HTMLAnchorElement> & {
        href: string;
    };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

export const Button: React.FC<ButtonProps> = ({
    variant = 'primary',
    children,
    className = '',
    ...props
}) => {
    const classes = `${styles.button} ${styles[variant]} ${className}`;
    const content = (
        <>
            <span className={styles.stateLayer}></span>
            <span className={styles.label}>{children}</span>
        </>
    );

    if ('href' in props && typeof props.href === 'string') {
        const { href, ...anchorProps } = props as ButtonAsLink;
        return (
            <a className={classes} href={href} {...anchorProps}>
                {content}
            </a>
        );
    }

    return (
        <button className={classes} {...(props as ButtonAsButton)}>
            {content}
        </button>
    );
};
