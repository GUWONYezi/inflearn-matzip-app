import {colors} from '@/constants/colors';
import {numbers} from '@/constants/numbers';
import {getDateDetails} from '@/utils/date';
import Ionicons from '@react-native-vector-icons/ionicons';
import React, {useEffect, useMemo, useRef, useState} from 'react';
import {
  Dimensions,
  FlatList,
  FlatListComponent,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

interface YearSelectorProps {
  onClosed: () => void;
  onSelectedYear: (selYearData: number) => void;
  selYear?: number;
}

const deviceHeight = Dimensions.get('window').height;

function YearSelector({onClosed, onSelectedYear, selYear}: YearSelectorProps) {
  const today = getDateDetails(new Date());
  const [curYear, setCurYear] = useState<number>(today.year);
  const calArr = Array.from(
    {length: numbers.CALENDAR_MAX_YEAR - numbers.CALENDAR_MIN_YEAR + 1},
    (_, i) => numbers.CALENDAR_MIN_YEAR + i,
  );
  const [selectedYear, setSelectedYear] = useState<number | null | undefined>(
    selYear,
  );
  const [scrollY, setScrollY] = useState(0);

  function handleSelYear(selYearData: number) {
    setSelectedYear(selYearData);
  }

  useEffect(() => {
    const curYearData = selYear ? selYear : today.year;
    setCurYear(curYearData);

    const yearIndex = curYearData - numbers.CALENDAR_MIN_YEAR;
    const row = Math.floor(yearIndex / 4);
    const scrollToY = row * 46.2 + 15;

    setScrollY(scrollToY);
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.yearSelContainer}>
        <FlatList
          showsVerticalScrollIndicator={false}
          contentOffset={{x: 0, y: scrollY}}
          initialNumToRender={curYear - numbers.CALENDAR_MIN_YEAR}
          numColumns={4}
          data={calArr}
          contentContainerStyle={styles.yearSelList}
          renderItem={yearData => (
            <Pressable
              key={yearData.item}
              style={[
                styles.yearSelBox,
                selectedYear === yearData.item
                  ? styles.selectedBox
                  : styles.noSelectedBox,
              ]}
              onPress={() => {
                handleSelYear(yearData.item);
                onSelectedYear(yearData.item);
              }}>
              <Text
                style={[
                  styles.yearSelText,
                  selectedYear === yearData.item
                    ? styles.selectedText
                    : styles.noSelectedText,
                ]}>
                {yearData.item}
              </Text>
            </Pressable>
          )}
          keyExtractor={yearData => String(yearData)}
        />
      </View>
      <Pressable style={styles.bottomButton} onPress={onClosed}>
        <Text style={{fontWeight: 'bold'}}>닫기</Text>
        <Ionicons name="chevron-up" color={colors.GRAY_500} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    zIndex: 1,
    width: '100%',
    height: deviceHeight / 4,
    backgroundColor: colors.WHITE,
    position: 'absolute',
    top: 0,
    alignItems: 'center',
    flexDirection: 'column',
    justifyContent: 'space-between',
  },
  yearSelContainer: {
    height: deviceHeight / 4 - 50,
  },
  yearSelList: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  yearSelBox: {
    fontSize: 20,
    paddingBottom: 5,
    paddingTop: 5,
    paddingRight: 20,
    paddingLeft: 20,
    marginLeft: 10,
    marginRight: 10,
    marginTop: 7,
    marginBottom: 7,
    color: colors.BLACK,
  },
  yearSelText: {
    fontSize: 15,
  },
  noSelectedBox: {
    borderWidth: 1,
  },
  selectedBox: {
    backgroundColor: colors.PINK_700,
    //borderColor: colors.PINK_700,
  },
  noSelectedText: {
    color: colors.BLACK,
  },
  selectedText: {
    color: colors.WHITE,
    fontWeight: 'bold',
  },
  bottomButton: {
    width: '100%',
    height: 40,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 3,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: colors.GRAY_300,
  },
});

export default YearSelector;
