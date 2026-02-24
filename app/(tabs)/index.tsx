import { useState, useEffect } from "react";
import { Image } from "expo-image";
import {
  StyleSheet,
  TextInput,
  TouchableOpacity,
  FlatList,
  View,
  Pressable,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import ParallexScrollView from "@/components/parallax-scroll-view";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { HelloWave } from "@/components/hello-wave";

export default function HomeScreen() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState<
    { id: string; text: string; completed: boolean; timer?: number }[]
  >([]);
  const [completedCount, setCompletedCount] = useState(0);
  const [timers, setTimers] = useState<{
    [key: string]: ReturnType<typeof setTimeout>;
  }>({});

  // ✅ ADD TASK (FIXED)
  const addTask = () => {
    if (task.trim() === "") return;

    const newTask = {
      id: Date.now().toString(),
      text: task,
      completed: false,
    };

    setTasks((prev) => [...prev, newTask]);
    setTask("");
  };

  // ✅ DELETE TASK (FIXED + clear timer)
  const deleteTask = (id: string) => {
    if (timers[id]) {
      clearTimeout(timers[id]);
    }

    setTimers((prev) => {
      const newTimers = { ...prev };
      delete newTimers[id];
      return newTimers;
    });

    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  // ✅ TOGGLE TASK (FULLY FIXED)
  const toggleTask = (id: string) => {
    setTasks((prevTasks) => {
      const updatedTasks = prevTasks.map((t) =>
        t.id === id
          ? {
              ...t,
              completed: !t.completed,
              timer: !t.completed ? 5 : undefined,
            }
          : t,
      );

      setCompletedCount(updatedTasks.filter((t) => t.completed).length);

      const toggled = updatedTasks.find((t) => t.id === id);

      if (toggled?.completed) {
        startAutoRemoveTimer(id);
      } else if (timers[id]) {
        clearTimeout(timers[id]);
        setTimers((prev) => {
          const newTimers = { ...prev };
          delete newTimers[id];
          return newTimers;
        });
      }

      return updatedTasks;
    });
  };

  // ✅ TIMER (FIXED)
  const startAutoRemoveTimer = (id: string) => {
    if (timers[id]) {
      clearTimeout(timers[id]);
    }

    let timeLeft = 10;

    const updateTimer = () => {
      timeLeft--;

      setTasks((prev) =>
        prev.map((t) => (t.id === id ? { ...t, timer: timeLeft } : t)),
      );

      if (timeLeft <= 0) {
        deleteTask(id);
      } else {
        const newTimer = setTimeout(updateTimer, 1000);
        setTimers((prev) => ({ ...prev, [id]: newTimer }));
      }
    };

    const newTimer = setTimeout(updateTimer, 1000);
    setTimers((prev) => ({ ...prev, [id]: newTimer }));
  };

  // ✅ CLEANUP
  useEffect(() => {
    return () => {
      Object.values(timers).forEach((timer) => clearTimeout(timer));
    };
  }, []);

  return (
    <ParallexScrollView
      headerBackgroundColor={{ light: "#e8f5e9", dark: "#e8f5e9" }}
      headerImage={
        <Image
          source={require("@/assets/images/task1.png")}
          style={styles.headerImage}
          contentFit="cover"
        />
      }
    >
      <ThemedView style={styles.container}>
        <View style={styles.greetingSection}>
          <ThemedText style={styles.greeting}>
            Welcome Student <HelloWave />
          </ThemedText>
          <ThemedText style={styles.subtitle}>
            Stay organized and achieve your goals
          </ThemedText>
        </View>

        {/* STATS */}
        <View style={styles.statsContainer}>
          <LinearGradient
            colors={["rgba(59, 130, 246, 0.1)", "rgba(59, 130, 246, 0.05)"]}
            style={styles.statCard}
          >
            <ThemedText style={styles.statNumber}>{tasks.length}</ThemedText>
            <ThemedText style={styles.statLabel}>Total Tasks</ThemedText>
          </LinearGradient>

          <LinearGradient
            colors={["rgba(16, 185, 129, 0.1)", "rgba(16, 185, 129, 0.05)"]}
            style={styles.statCard}
          >
            <ThemedText style={styles.statNumber}>{completedCount}</ThemedText>
            <ThemedText style={styles.statLabel}>Completed</ThemedText>
          </LinearGradient>
        </View>

        {/* INPUT */}
        <View style={styles.inputSection}>
          <ThemedText style={styles.sectionTitle}>Add New Task</ThemedText>

          <LinearGradient
            colors={["rgba(30, 41, 59, 0.8)", "rgba(15, 23, 42, 0.6)"]}
            style={styles.inputContainer}
          >
            <Ionicons name="add-circle-outline" size={24} color="#3b82f6" />

            <TextInput
              placeholder="What needs to be done?"
              value={task}
              onChangeText={setTask}
              style={styles.input}
              placeholderTextColor="#94a3b8"
              onSubmitEditing={addTask}
              returnKeyType="done"
            />

            {/* ✅ FIXED BUTTON */}
            <TouchableOpacity onPress={addTask}>
              <LinearGradient
                colors={["#3b82f6", "#2563eb"]}
                style={styles.addButton}
              >
                <Ionicons name="arrow-forward" size={20} color="#fff" />
              </LinearGradient>
            </TouchableOpacity>
          </LinearGradient>
        </View>

        {/* TASK LIST */}
        <View style={styles.tasksSection}>
          <ThemedText style={styles.sectionTitle}>
            {tasks.length > 0 ? "Your Tasks" : "No Tasks Yet"}
          </ThemedText>

          <FlatList
            data={tasks}
            keyExtractor={(item) => item.id}
            scrollEnabled={false}
            renderItem={({ item }) => (
              <Pressable
                style={styles.taskItemWrapper}
                onPress={() => toggleTask(item.id)}
              >
                <LinearGradient
                  colors={["rgba(30, 41, 59, 0.7)", "rgba(15, 23, 42, 0.5)"]}
                  style={styles.taskItem}
                >
                  <View style={styles.taskContent}>
                    <LinearGradient
                      colors={
                        item.completed
                          ? ["#10b981", "#059669"]
                          : ["#334155", "#1e293b"]
                      }
                      style={styles.checkbox}
                    >
                      {item.completed && (
                        <Ionicons name="checkmark" size={16} color="#fff" />
                      )}
                    </LinearGradient>

                    <View style={{ flex: 1 }}>
                      <ThemedText
                        style={[
                          styles.taskText,
                          item.completed && styles.completedTaskText,
                        ]}
                      >
                        {item.text}
                      </ThemedText>

                      {item.completed && item.timer !== undefined && (
                        <ThemedText style={styles.timerText}>
                          Removing in {item.timer}s
                        </ThemedText>
                      )}
                    </View>
                  </View>

                  <TouchableOpacity onPress={() => deleteTask(item.id)}>
                    <Ionicons name="close-circle" size={24} color="#f87171" />
                  </TouchableOpacity>
                </LinearGradient>
              </Pressable>
            )}
          />
        </View>
      </ThemedView>
    </ParallexScrollView>
  );
}
const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 32,
    backgroundColor: "transparent",
  },

  headerImage: {
    width: "100%",
    height: 260,
    position: "absolute",
    bottom: 0,
  },

  greetingSection: {
    marginBottom: 28,
    marginTop: 8,
  },

  greeting: {
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 8,
    color: "#f8fafc",
    letterSpacing: -0.5,
  },

  subtitle: {
    fontSize: 14,
    fontWeight: "400",
    color: "#cbd5e1",
    letterSpacing: 0.2,
  },

  statsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 32,
    gap: 12,
  },

  statCard: {
    flex: 1,
    borderRadius: 16,
    padding: 16,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "rgba(51, 65, 85, 0.5)",
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 3,
    overflow: "hidden",
  },

  statNumber: {
    fontSize: 24,
    fontWeight: "700",
    color: "#3b82f6",
    marginBottom: 4,
  },

  statLabel: {
    fontSize: 12,
    fontWeight: "500",
    color: "#94a3b8",
    textAlign: "center",
  },

  inputSection: {
    marginBottom: 28,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#f8fafc",
    marginBottom: 12,
    letterSpacing: -0.3,
  },

  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 14,
    paddingHorizontal: 16,
    height: 58,
    borderWidth: 1.5,
    borderColor: "rgba(59, 130, 246, 0.3)",
    shadowColor: "#3b82f6",
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 5,
    overflow: "hidden",
  },

  input: {
    flex: 1,
    fontSize: 16,
    marginLeft: 12,
    color: "#f8fafc",
    fontWeight: "500",
  },

  addButton: {
    height: 42,
    width: 42,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#3b82f6",
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 6,
    overflow: "hidden",
  },

  tasksSection: {
    marginBottom: 16,
  },

  taskItemWrapper: {
    marginBottom: 10,
    overflow: "hidden",
  },

  taskItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: "#3b82f6",
    borderWidth: 1,
    borderColor: "rgba(51, 65, 85, 0.4)",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 2,
  },

  taskContent: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    marginRight: 12,
  },

  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: "rgba(71, 85, 105, 0.6)",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
    overflow: "hidden",
  },

  checkboxChecked: {
    borderColor: "#10b981",
  },

  taskText: {
    color: "#f8fafc",
    fontSize: 15,
    fontWeight: "500",
    flex: 1,
  },

  completedTaskText: {
    color: "#64748b",
    textDecorationLine: "line-through",
    fontWeight: "400",
  },

  timerText: {
    fontSize: 12,
    fontWeight: "500",
    color: "#f97316",
    marginTop: 4,
  },

  emptyContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 60,
  },

  emptyText: {
    textAlign: "center",
    marginTop: 16,
    fontSize: 16,
    fontWeight: "500",
    color: "#94a3b8",
  },
});
