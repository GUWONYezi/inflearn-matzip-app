import {colors} from '@/constants/colors';
import {isSameAsCurrentDate, MonthYear} from '@/utils/date';
import Ionicons from '@react-native-vector-icons/ionicons/static';
import React, {useState} from 'react';
import {FlatList, Pressable, StyleSheet, Text, View} from 'react-native';
import DayOfWeeks from './DayOfWeeks';
import DateBox from './DateBox';
import {ResponseCalendarPost} from '@/api/post';
import YearSelector from './YearSelector';

interface CalendarProps {
  monthYear: MonthYear;
  onChangeMonth: (increment: number) => void;
  selectedDate: number;
  onPressDate: (date: number) => void;
  schedules: ResponseCalendarPost;
}

function Calendar({
  monthYear,
  onChangeMonth,
  selectedDate,
  onPressDate,
  schedules,
}: CalendarProps) {
  const {month, year, firstDOW, lastDate} = monthYear;
  const [yearSelectorOpen, setYearSelectorOpen] = useState<boolean>(false);

  // 년도 선택 콜백 이벤트
  function handleSelectedYear(selYearData: number) {
    const diff = selYearData - year;

    if (diff === 0) {
      return;
    }

    onChangeMonth(12 * diff);
  }

  return (
    <>
      {yearSelectorOpen && (
        <YearSelector
          selYear={year}
          onClosed={() => setYearSelectorOpen(false)}
          onSelectedYear={handleSelectedYear}
        />
      )}
      <View style={styles.headerContainer}>
        <Pressable style={styles.monthButton} onPress={() => onChangeMonth(-1)}>
          <Ionicons name="arrow-back" color={colors.BLACK} />
        </Pressable>
        <Pressable
          style={styles.monthYearContainer}
          onPress={() => setYearSelectorOpen(true)}>
          <Text style={styles.monthYearText}>
            {year}년 {month}월
          </Text>
          <Ionicons name="chevron-down" color={colors.GRAY_500} size={15} />
        </Pressable>
        <Pressable style={styles.monthButton} onPress={() => onChangeMonth(1)}>
          <Ionicons name="arrow-forward" color={colors.BLACK} />
        </Pressable>
      </View>
      <DayOfWeeks />
      <View style={styles.bodyContainer}>
        <FlatList
          data={Array.from({length: lastDate + firstDOW}, (_, index) => ({
            id: index,
            date: index - firstDOW + 1, // 1일이 첫번째 칸이 아닐 수 있음
          }))}
          renderItem={({item}) => (
            <DateBox
              date={item.date}
              isToday={isSameAsCurrentDate(year, month, item.date)}
              selectedDate={selectedDate}
              onPressDate={onPressDate}
              hasSchedule={Boolean(schedules[item.date])}
            />
          )}
          keyExtractor={item => String(item.id)}
          numColumns={7}
        />
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: 25,
    marginVertical: 16,
  },
  monthYearContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    padding: 10,
    gap: 5,
  },
  monthButton: {
    padding: 10,
  },
  monthYearText: {
    fontSize: 18,
    fontWeight: '500',
    color: colors.BLACK,
  },
  bodyContainer: {
    backgroundColor: colors.GRAY_100,
    borderBottomColor: colors.GRAY_300,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
});

export default Calendar;
