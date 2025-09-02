import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { BORDERRADIUS, SPACING } from '../theme/theme';
import CustomeIcon from './CustomeIcon';

interface BGIconProps {
  name: string;
  color: string;
  size: number;
  BgColor: string;
}
const BGIcon: React.FC<BGIconProps> = ({ name, color, size, BgColor }) => {
  return (
    <View style={[styles.iconBG,{backgroundColor:BgColor}]}>
      <CustomeIcon name={name} color={color} size={size}/>
    </View>
  );
};

const styles = StyleSheet.create({
  iconBG: {
    height: SPACING.space_30,
    width: SPACING.space_30,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: BORDERRADIUS.radius_8,
  },
});
export default BGIcon;
