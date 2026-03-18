import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Keyboard,
  SafeAreaView,
  StatusBar as RNStatusBar,
  TouchableWithoutFeedback
} from 'react-native';

export default function App() {
  const [task, setTask] = useState('');
  const [taskItems, setTaskItems] = useState([
    { id: '1', text: 'Помыть кота 🐱' },
    { id: '2', text: 'Сдать лабу №26 🚀' }
  ]);
  const [isDarkMode, setIsDarkMode] = useState(false);

  const theme = {
    bg: isDarkMode ? '#1A1C1E' : '#F7F9FC',
    card: isDarkMode ? '#2D3135' : '#FFFFFF',
    text: isDarkMode ? '#ECECEC' : '#1A1C1E',
    subText: isDarkMode ? '#9BA1A6' : '#7D848D',
    accent: '#8B93FF',
    inputBg: isDarkMode ? '#25282B' : '#FFFFFF',
    statusBarStyle: isDarkMode ? 'light-content' : 'dark-content',
  };

  const handleAddTask = () => {
    if (task && task.trim().length > 0) {
      setTaskItems([{ id: Date.now().toString(), text: task }, ...taskItems]);
      setTask('');
      Keyboard.dismiss();
    }
  };

  const completeTask = (id) => {
    setTaskItems(taskItems.filter(item => item.id !== id));
  };

  const renderTask = ({ item }) => (
    <View style={[styles.item, { backgroundColor: theme.card }]}>
      <View style={styles.itemLeft}>
        <TouchableOpacity 
          style={[styles.checkbox, { borderColor: theme.accent }]} 
          onPress={() => completeTask(item.id)}
        >
           <View style={[styles.innerCheck, { backgroundColor: theme.accent, opacity: 0.2 }]} />
        </TouchableOpacity>
        <Text style={[styles.itemText, { color: theme.text }]}>{item.text}</Text>
      </View>
      <TouchableOpacity onPress={() => completeTask(item.id)} hitSlop={10}>
        <Text style={styles.deleteIcon}>✕</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.bg }]}>
      <RNStatusBar barStyle={theme.statusBarStyle} />
      
      {/* Закрытие клавиатуры при клике на пустое место */}
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={{ flex: 1 }}>
          
          {/* Header */}
          <View style={styles.header}>
            <View>
              <Text style={[styles.greeting, { color: theme.subText }]}>План на день</Text>
              <Text style={[styles.title, { color: theme.text }]}>Задачи</Text>
            </View>
            <TouchableOpacity 
              style={[styles.themeToggle, { backgroundColor: theme.card }]} 
              onPress={() => setIsDarkMode(!isDarkMode)}
            >
              <Text style={{ fontSize: 22 }}>{isDarkMode ? '☀️' : '🌙'}</Text>
            </TouchableOpacity>
          </View>

          {/* List */}
          <FlatList
            data={taskItems}
            renderItem={renderTask}
            keyExtractor={item => item.id}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
            ListEmptyComponent={
              <View style={styles.emptyContainer}>
                <Text style={[styles.emptyText, { color: theme.subText }]}>Все дела сделаны! ✨</Text>
              </View>
            }
          />

          {/* Исправленный KeyboardAvoidingView */}
          <KeyboardAvoidingView
            behavior={Platform.OS === "ios" ? "padding" : "height"}
            keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 20}
            style={styles.inputWrapper}
          >
            <View style={[styles.inputContainer, { backgroundColor: theme.inputBg }]}>
              <TextInput
                style={[styles.input, { color: theme.text }]}
                placeholder={'Добавить задачу...'}
                placeholderTextColor={theme.subText}
                value={task}
                onChangeText={text => setTask(text)}
              />
              <TouchableOpacity onPress={handleAddTask} activeOpacity={0.7}>
                <View style={[styles.addButton, { backgroundColor: theme.accent }]}>
                  <Text style={styles.addIcon}>+</Text>
                </View>
              </TouchableOpacity>
            </View>
          </KeyboardAvoidingView>

        </View>
      </TouchableWithoutFeedback>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 25,
    marginTop: Platform.OS === 'android' ? 40 : 10,
    paddingBottom: 20,
  },
  greeting: {
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1.5,
  },
  title: {
    fontSize: 36,
    fontWeight: '900',
    marginTop: 2,
  },
  themeToggle: {
    width: 55,
    height: 55,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  listContent: {
    paddingHorizontal: 25,
    paddingBottom: 150, // Больше отступ, чтобы инпут не перекрывал последнюю задачу
    paddingTop: 10,
  },
  item: {
    padding: 20,
    borderRadius: 28,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 10,
    elevation: 2,
  },
  itemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  checkbox: {
    width: 28,
    height: 28,
    borderRadius: 10,
    borderWidth: 2,
    marginRight: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  innerCheck: {
    width: 14,
    height: 14,
    borderRadius: 4,
  },
  itemText: {
    fontSize: 16,
    fontWeight: '600',
    width: '80%',
  },
  deleteIcon: {
    color: '#FF6B6B',
    fontSize: 22,
    fontWeight: 'bold',
  },
  inputWrapper: {
    width: '100%',
    paddingHorizontal: 25,
    paddingBottom: Platform.OS === 'ios' ? 20 : 30, // Чтобы инпут не лежал на краю экрана
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 25,
    paddingLeft: 22,
    paddingRight: 10,
    height: 70,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -5 }, // Тень вверх, чтобы отделить от клавиатуры
    shadowOpacity: 0.05,
    shadowRadius: 15,
    elevation: 10,
  },
  input: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
  },
  addButton: {
    width: 50,
    height: 50,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addIcon: {
    color: 'white',
    fontSize: 30,
    fontWeight: '300',
  },
  emptyContainer: {
    alignItems: 'center',
    marginTop: 120,
  },
  emptyText: {
    fontSize: 16,
    fontWeight: '600',
  }
});