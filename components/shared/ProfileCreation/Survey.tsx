import React, { useRef, useState } from 'react';
import { Dimensions, FlatList, ListRenderItemInfo, Text, TouchableOpacity, View, ViewToken } from 'react-native';

interface Question {
  id: string;
  question: string;
}

const QUESTIONS: Question[] = [
  { id: '1', question: 'Kako se zoveš?' },
  { id: '2', question: 'Koliko imaš godina?' },
  { id: '3', question: 'Koji ti je omiljeni jezik?' },
];

const SCREEN_WIDTH = Dimensions.get('window').width;

const  Survey = (): JSX.Element => {
  const flatListRef = useRef<FlatList<Question>>(null);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const handleAnswer = (answer: string) => {
    setAnswers(prev => ({ ...prev, [QUESTIONS[currentIndex].id]: answer }));

    if (currentIndex < QUESTIONS.length - 1) {
      flatListRef.current?.scrollToIndex({ index: currentIndex + 1, animated: true });
      setCurrentIndex(currentIndex + 1);
    } else {
      alert('Hvala na odgovorima!');
      // ovde možeš dalje da koristiš answers
    }
  };

  const onViewableItemsChanged = React.useRef(
    (info: { viewableItems: ViewToken<Question>[]; changed: ViewToken<Question>[] }) => {
      if (info.viewableItems.length > 0) {
        const index = info.viewableItems[0].index;
        if (index !== null) {
          setCurrentIndex(index);
        }
      }
    }
  ).current;

  const renderItem = ({ item }: ListRenderItemInfo<Question>) => (
    <View style={{
      height:'100%',
      alignItems:'center',
      justifyContent:'center',
      width: SCREEN_WIDTH,
      
    }}>
      <Text style={{ fontSize: 22, marginBottom: 20 }}>{item.question}</Text>
      <View style={{ flexDirection: 'row' }}>
        <TouchableOpacity
          onPress={() => handleAnswer('Da')}
          style={{
            backgroundColor: '#ddd',
            marginHorizontal: 10,
            paddingVertical: 15,
            paddingHorizontal: 25,
            borderRadius: 10,
          }}
        >
          <Text>Da</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => handleAnswer('Ne')}
          style={{
            backgroundColor: '#ddd',
            marginHorizontal: 10,
            paddingVertical: 15,
            paddingHorizontal: 25,
            borderRadius: 10,
          }}
        >
          <Text>Ne</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <FlatList
      ref={flatListRef}
      data={QUESTIONS}
      horizontal
      pagingEnabled
      showsHorizontalScrollIndicator={false}
      keyExtractor={(item) => item.id}
      renderItem={renderItem}
      onViewableItemsChanged={onViewableItemsChanged}
      viewabilityConfig={{ viewAreaCoveragePercentThreshold: 50 }}
    />
  );
}


export default Survey