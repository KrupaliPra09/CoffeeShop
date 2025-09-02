import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import LinearGradient from 'react-native-linear-gradient';
import { COLORS, SPACING } from '../theme/theme';
import CustomeIcon from './CustomeIcon';

interface GradiantBGIconProps {
  name: string;
  color: string;
  size: number;
}
const GradiantBGIcon: React.FC<GradiantBGIconProps> = ({
  name,
  color,
  size,
}) => {
  return (
    <View style={styles.container}>
      <LinearGradient
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 0 }}
        colors={[COLORS.primaryGreyHex, COLORS.primaryBlackHex]}
        style={styles.lenierGradiantBG}
      >
        <CustomeIcon name={name} color={color} size={size} />
      </LinearGradient>
    </View>
  );
};

export default GradiantBGIcon;

const styles = StyleSheet.create({
    container:{
        borderWidth:2,
        borderColor:COLORS.secondaryDarkGreyHex,
        borderRadius:SPACING.space_12,
        alignItems:'center',
        justifyContent:'center',
        backgroundColor:COLORS.secondaryDarkGreyHex,
        overflow:'hidden'
    },
    lenierGradiantBG:{
        height:SPACING.space_36,
        width:SPACING.space_36,
        alignItems:'center',
        justifyContent:'center'
    }
});
