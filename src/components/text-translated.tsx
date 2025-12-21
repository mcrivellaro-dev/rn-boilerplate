import React from 'react';
import { useTranslation } from 'react-i18next';
import { Text, TextStyle } from 'react-native';

interface Props {
    children: any;
    style?: TextStyle;
    translate?: boolean;
}

const TextTranslated = (props: Props) => {
    const { children, style, translate = true } = props;

    const { t, i18n } = useTranslation();

    return <Text style={style}> {translate ? t(children) : children}</Text>;
};

export default TextTranslated;