import { useState } from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View, Modal, Pressable } from 'react-native';

type Task = {
  id: string;
  title: string;
  description?: string;
  priority?: string;
  status: string;
};

type Props = {
  tasks: Task[];
  onNewTask: () => void;
  onViewDetails: (task: Task) => void;
  onOpenHistory: () => void;
};

export default function TaskList({ tasks, onNewTask, onViewDetails, onOpenHistory }: Props) {
  const [isDrawerVisible, setIsDrawerVisible] = useState(false);

  return (
    <View style={styles.container}>

      <View style={styles.header}>
        <TouchableOpacity onPress={() => setIsDrawerVisible(true)}>
          <Text style={styles.menuButton}>☰</Text>
        </TouchableOpacity>

        <Text style={styles.title}>Mis Tareas</Text>
      </View>

      <Modal
        visible={isDrawerVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setIsDrawerVisible(false)}
      >
        <View style={styles.drawerOverlay}>

          <View style={styles.drawerPanel}>
            <View style={styles.drawerHeader}>
              <Text style={styles.drawerTitle}>Configuración</Text>

              <Pressable onPress={() => setIsDrawerVisible(false)}>
                <Text style={styles.drawerClose}>←</Text>
              </Pressable>
            </View>

            <Pressable
              style={styles.drawerOption}
              onPress={() => {
                setIsDrawerVisible(false);
                onOpenHistory();
              }}
            >
              <Text style={styles.drawerIcon}>◷</Text>
              <Text style={styles.drawerOptionText}>Historial</Text>
            </Pressable>
          </View>

          <Pressable
            style={styles.drawerBackdrop}
            onPress={() => setIsDrawerVisible(false)}
          />

        </View>
      </Modal>

      <Text style={styles.taskCount}>Cantidad de tareas: {tasks.length}</Text>

      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.task}
            onPress={() => onViewDetails(item)}
          >
            <Text style={styles.taskName}>{item.title}</Text>
            <Text>Estado: {item.status}</Text>
          </TouchableOpacity>
        )}
        style={{ flex: 1 }}
      />

      <TouchableOpacity
        style={styles.addTaskButton}
        onPress={onNewTask}
      >
        <Text style={styles.addTaskButtonText}>+ Nueva Tarea</Text>
      </TouchableOpacity>
    </View>
  );

}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },

  menuButton: {
    fontSize: 28,
    marginRight: 15,
    fontWeight: 'bold',
  },

  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
    paddingTop: 60,
  },

  title: {
    fontSize: 40,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  task: {
    padding: 15,
    marginTop: 12,
    borderWidth: 1,
    borderColor: '#acabab',
    borderRadius: 8,
  },

  taskCount: {
    fontSize: 18,
    marginBottom: 10,
  },

  taskName: {
    fontSize: 18,
    fontWeight: 'bold',
  },

  addTaskButton: {
    backgroundColor: '#2196F3',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    width: 200,
    height: 60,
    alignSelf: 'center',
    marginTop: 10,
    marginBottom: 20,
  },

  addTaskButtonText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },

  drawerOverlay: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },

  drawerPanel: {
    width: 280,
    backgroundColor: '#fff',
    padding: 20,
    paddingTop: 60,
  },

  drawerHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 25,
  },

  drawerClose: {
    fontSize: 24,
    color: '#666',
  },

  drawerIcon: {
    fontSize: 40,
    marginRight: 12,
  },

  drawerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
  },

  drawerOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    paddingHorizontal: 10,
    borderRadius: 8,
  },

  drawerOptionText: {
    fontSize: 20,
  },

  drawerBackdrop: {
    flex: 1,
  },
});