import {
  StyleSheet,
  View,
  ScrollView,
  TouchableOpacity,
  Pressable,
} from "react-native";
import { ThemedText } from "@/components/themed-text";
import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { styles } from "./explore.styles";
export default function ProfileScreen() {
  return (
    <LinearGradient colors={["#0f172a", "#1e293b"]} style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={styles.container}>
        {/* Profile Header Section */}
        <View style={styles.headerSection}>
          {/* Profile Image */}
          <View style={styles.imageWrapper}>
            <Image
              source={require("@/assets/images/student2.png")}
              style={styles.profileImage}
              contentFit="cover"
            />
          </View>

          <ThemedText style={styles.name}>Student X</ThemedText>

          <ThemedText style={styles.course}>
            B.Tech - Computer Science
          </ThemedText>

          {/* Stats Row */}
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <ThemedText style={styles.statValue}>xyz</ThemedText>
              <ThemedText style={styles.statLabel}>CGPA</ThemedText>
            </View>
            <View style={styles.divider} />
            <View style={styles.statItem}>
              <ThemedText style={styles.statValue}>6</ThemedText>
              <ThemedText style={styles.statLabel}>Semester</ThemedText>
            </View>
            <View style={styles.divider} />
            <View style={styles.statItem}>
              <ThemedText style={styles.statValue}>95%</ThemedText>
              <ThemedText style={styles.statLabel}>Attendance</ThemedText>
            </View>
          </View>

          {/* Edit Button */}
          <Pressable
            style={({ pressed }) => [
              styles.editButton,
              { opacity: pressed ? 0.8 : 1 },
            ]}
          >
            <Ionicons name="pencil" size={18} color="#fff" />
            <ThemedText style={styles.editText}>Edit Profile</ThemedText>
          </Pressable>
        </View>

        {/* Contact Information Section */}
        <View style={styles.sectionContainer}>
          <ThemedText style={styles.sectionTitle}>
            Contact Information
          </ThemedText>
          <View style={styles.infoCard}>
            <View style={styles.infoRow}>
              <View style={styles.iconBackground}>
                <Ionicons name="mail" size={20} color="#3b82f6" />
              </View>
              <View style={styles.infoContent}>
                <ThemedText style={styles.infoLabel}>Email</ThemedText>
                <ThemedText style={styles.infoText}>
                  chetaniya@email.com
                </ThemedText>
              </View>
            </View>

            <View style={styles.dividerLine} />

            <View style={styles.infoRow}>
              <View style={styles.iconBackground}>
                <Ionicons name="call" size={20} color="#3b82f6" />
              </View>
              <View style={styles.infoContent}>
                <ThemedText style={styles.infoLabel}>Phone</ThemedText>
                <ThemedText style={styles.infoText}>+91 9876543210</ThemedText>
              </View>
            </View>

            <View style={styles.dividerLine} />

            <View style={styles.infoRow}>
              <View style={styles.iconBackground}>
                <Ionicons name="school" size={20} color="#3b82f6" />
              </View>
              <View style={styles.infoContent}>
                <ThemedText style={styles.infoLabel}>Year</ThemedText>
                <ThemedText style={styles.infoText}>
                  3rd Year Student
                </ThemedText>
              </View>
            </View>
          </View>
        </View>

        {/* Quick Actions */}
        <View style={styles.actionsContainer}>
          <ThemedText style={styles.sectionTitle}>Quick Actions</ThemedText>
          <View style={styles.actionsGrid}>
            <TouchableOpacity style={styles.actionButton}>
              <Ionicons name="document-text" size={24} color="#3b82f6" />
              <ThemedText style={styles.actionLabel}>Transcripts</ThemedText>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton}>
              <Ionicons name="calendar" size={24} color="#3b82f6" />
              <ThemedText style={styles.actionLabel}>Schedule</ThemedText>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton}>
              <Ionicons name="settings" size={24} color="#3b82f6" />
              <ThemedText style={styles.actionLabel}>Settings</ThemedText>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </LinearGradient>
  );
}
